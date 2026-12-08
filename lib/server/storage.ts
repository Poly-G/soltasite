import 'server-only';
import { checkDatabaseError, type Database } from './database.ts';
import { ApiError, unavailable } from './errors.ts';
import { ASSET_BUCKETS, UPLOAD_RULES } from './policies.ts';

export type MaterialAsset = { id: string; order_id: string; kind: 'headshot' | 'resume' | 'font'; path: string; content_type: string; size_bytes: number };
function hasSignature(bytes: Uint8Array, asset: MaterialAsset): boolean {
  const prefix = Buffer.from(bytes);
  if (asset.content_type === 'image/jpeg') return prefix.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
  if (asset.content_type === 'image/png') return prefix.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (asset.content_type === 'application/pdf') return prefix.subarray(0, 5).toString('ascii') === '%PDF-';
  if (asset.kind === 'font') return ['OTTO', 'wOFF', 'wOF2', 'true'].includes(prefix.subarray(0, 4).toString('ascii')) || prefix.subarray(0, 4).equals(Buffer.from([0, 1, 0, 0]));
  return false;
}

type References = { headshots: string[]; resume: string | null; font_file: string | null };
type SignedAsset = { asset: MaterialAsset; url: string };

function fileName(asset: MaterialAsset, orderId: string) {
  const [folder, name, extra] = asset.path.split('/');
  if (asset.order_id !== orderId || folder !== orderId || !name || extra !== undefined ||
      !name.startsWith(asset.id + '.') || !/^[a-z0-9-]+\.[a-z0-9]+$/i.test(name)) unavailable();
  return name;
}

async function removeInvalid(db: Database, asset: MaterialAsset) {
  const removed = await db.storage.from(ASSET_BUCKETS[asset.kind]).remove([asset.path]);
  checkDatabaseError(removed.error);
}

// An order has at most 32 reservations. List its folder once per bucket and
// sign only the exact paths from the already-authorized database rows.
async function prepareBucket(db: Database, orderId: string, assets: MaterialAsset[], recovering: boolean): Promise<SignedAsset[]> {
  const bucket = db.storage.from(ASSET_BUCKETS[assets[0].kind]);
  const names = assets.map(asset => fileName(asset, orderId));
  const listing = await bucket.list(orderId, { limit: 100, ...(assets.length === 1 ? { search: names[0] } : {}) });
  checkDatabaseError(listing.error);
  const files = new Map(listing.data?.map(file => [file.name, file]));
  for (const [i, asset] of assets.entries()) {
    const file = files.get(names[i]);
    if (!file && recovering) return [];
    const size = Number(file?.metadata?.size);
    const mime = String(file?.metadata?.mimetype ?? '').split(';')[0].trim().toLowerCase();
    if (!file || size !== Number(asset.size_bytes) || size > UPLOAD_RULES[asset.kind].maxBytes || mime !== asset.content_type) {
      if (file) await removeInvalid(db, asset);
      throw new ApiError(422, 'upload_incomplete', 'One of the files has not finished uploading or has an unsupported format. Please upload it again.');
    }
  }

  const signed = await bucket.createSignedUrls(assets.map(asset => asset.path), 60);
  checkDatabaseError(signed.error);
  const urls = new Map(signed.data?.filter(item => !item.error).map(item => [item.path, item.signedUrl]));
  return assets.map(asset => {
    const url = urls.get(asset.path);
    if (!url) unavailable();
    return { asset, url };
  });
}

async function checkFile(db: Database, { asset, url }: SignedAsset, signal?: AbortSignal) {
  const response = await fetch(url, {
    headers: { Range: 'bytes=0-63' },
    signal: signal ? AbortSignal.any([AbortSignal.timeout(5000), signal]) : AbortSignal.timeout(5000),
    redirect: 'error', cache: 'no-store',
  });
  if (!response.ok || !response.body) unavailable();
  const reader = response.body.getReader();
  const bytes = new Uint8Array(64);
  let length = 0;
  try {
    while (length < bytes.length) {
      const chunk = await reader.read();
      if (chunk.done) break;
      const part = chunk.value.subarray(0, bytes.length - length);
      bytes.set(part, length);
      length += part.length;
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  if (!hasSignature(bytes.subarray(0, length), asset)) {
    await removeInvalid(db, asset);
    throw new ApiError(422, 'file_format_mismatch', 'A file does not match its selected format. Please choose the original file and try again.');
  }
}

async function verifyFiles(db: Database, orderId: string, files: SignedAsset[], signal?: AbortSignal) {
  // Keep at most three downloads in flight. Only mark the batch after every check succeeds.
  for (let i = 0; i < files.length; i += 3) {
    signal?.throwIfAborted();
    await Promise.all(files.slice(i, i + 3).map(file => checkFile(db, file, signal)));
  }
  signal?.throwIfAborted();
  const verified = await db.from('soltasite_assets').update({ verified_at: new Date().toISOString() })
    .eq('order_id', orderId).in('id', files.map(file => file.asset.id));
  checkDatabaseError(verified.error);
}

export async function recoverUploadedAsset(asset: MaterialAsset, db: Database): Promise<boolean> {
  const files = await prepareBucket(db, asset.order_id, [asset], true);
  if (!files.length) return false;
  await verifyFiles(db, asset.order_id, files);
  return true;
}

export async function verifyMaterialAssets(orderId: string, assets: References, db: Database, signal?: AbortSignal) {
  const ids = [...assets.headshots, assets.resume, assets.font_file].filter((id): id is string => id !== null);
  if (!ids.length) return;
  signal?.throwIfAborted();
  const { data, error } = await db.from('soltasite_assets')
    .select('id,order_id,kind,path,content_type,size_bytes').eq('order_id', orderId).in('id', ids);
  checkDatabaseError(error);
  if (!data || data.length !== ids.length) throw new ApiError(403, 'invalid_asset', 'One of the files is not available for this order.');

  const groups = new Map<string, MaterialAsset[]>();
  for (const asset of data as MaterialAsset[]) {
    const expected = assets.headshots.includes(asset.id) ? 'headshot' : asset.id === assets.resume ? 'resume' : 'font';
    if (asset.kind !== expected) throw new ApiError(422, 'invalid_asset_kind', 'A file was selected in the wrong section.');
    const bucket = ASSET_BUCKETS[asset.kind];
    const group = groups.get(bucket) ?? [];
    group.push(asset);
    groups.set(bucket, group);
  }
  const batches = await Promise.all([...groups.values()].map(group => prepareBucket(db, orderId, group, false)));
  await verifyFiles(db, orderId, batches.flat(), signal);
}
