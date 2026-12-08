import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import { database } from '../../lib/server/database.ts';
import { recoverUploadedAsset, verifyMaterialAssets, type MaterialAsset } from '../../lib/server/storage.ts';

const refs = { headshots: Array.from({ length: 12 }, (_, i) => 'photo' + i), resume: 'resume', font_file: 'font' };
const rows: MaterialAsset[] = [...refs.headshots, refs.resume, refs.font_file].map(id => {
  const kind = id === 'resume' || id === 'font' ? id : 'headshot';
  const extension = { headshot: 'jpg', resume: 'pdf', font: 'woff2' }[kind];
  return { id, order_id: 'order', path: 'order/' + id + '.' + extension, kind, size_bytes: 100,
    content_type: { headshot: 'image/jpeg', resume: 'application/pdf', font: 'font/woff2' }[kind] };
});

function fixture(t: TestContext, fault = '') {
  const calls = { select: 0, list: 0, sign: 0, read: 0, update: 0, remove: 0 };
  t.mock.method(globalThis, 'fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    const path = url.pathname;
    assert.equal(url.host, 'fixture.supabase.co');
    if (path.endsWith('/soltasite_assets')) {
      assert.equal(url.searchParams.get('order_id'), 'eq.order');
      if (request.method === 'PATCH') {
        calls.update++;
        assert.ok((await request.json()).verified_at);
        assert.equal(url.searchParams.get('id'), 'in.(' + rows.map(row => row.id).join(',') + ')');
        return new Response(null, { status: 204 });
      }
      calls.select++;
      return Response.json(rows.map((row, i) => i === 0 && fault === 'foreign' ? { ...row, path: 'other/photo0.jpg' } : row));
    }
    if (path.includes('/object/list/')) {
      calls.list++;
      assert.equal((await request.json()).prefix, 'order');
      return Response.json(rows.filter(row => (row.kind === 'headshot') === path.endsWith('headshots') &&
        !(fault === 'missing' && row.id === 'photo0')).map(row => ({
        name: row.path.split('/')[1], metadata: { size: row.size_bytes, mimetype: row.content_type },
      })));
    }
    if (request.method === 'DELETE') {
      calls.remove++;
      assert.deepEqual((await request.json()).prefixes, ['order/photo0.jpg']);
      return Response.json([]);
    }
    if (request.method === 'POST' && path.includes('/object/sign/')) {
      calls.sign++;
      const { paths, expiresIn } = await request.json();
      assert.equal(expiresIn, 60);
      return Response.json(paths.reverse().map((p: string) => ({
        path: p, signedURL: '/object/sign/files/' + p, error: fault === 'unsigned' ? 'failed' : null,
      })));
    }
    assert.equal(request.headers.get('range'), 'bytes=0-63');
    calls.read++;
    const body = path.endsWith('.pdf') ? '%PDF-' : path.endsWith('.woff2') ? 'wOF2' :
      fault === 'bad' && path.endsWith('photo0.jpg') ? 'bad' : new Uint8Array([255, 216, 255]);
    return new Response(body, { status: 206 });
  });
  return { db: database({ supabaseUrl: 'https://fixture.supabase.co', supabaseSecret: 'test-only' }), calls };
}

test('the SDK verifies 14 files in 20 requests and writes once', async t => {
  const { db, calls } = fixture(t);
  await verifyMaterialAssets('order', refs, db);
  assert.deepEqual(calls, { select: 1, list: 2, sign: 2, read: 14, update: 1, remove: 0 });
});

for (const fault of ['missing', 'foreign', 'unsigned', 'bad']) {
  test('no partial verification for ' + fault + ' files', async t => {
    const { db, calls } = fixture(t, fault);
    await assert.rejects(verifyMaterialAssets('order', refs, db),
      { code: ({ missing: 'upload_incomplete', foreign: 'service_unavailable', unsigned: 'service_unavailable', bad: 'file_format_mismatch' })[fault] });
    assert.equal(calls.update, 0);
    assert.equal(calls.remove, fault === 'bad' ? 1 : 0);
  });
}

test('an interrupted upload needs just one lookup and cancellation prevents verification', async t => {
  const { db, calls } = fixture(t, 'missing');
  assert.equal(await recoverUploadedAsset(rows[0], db), false);
  await assert.rejects(verifyMaterialAssets('order', refs, db, AbortSignal.abort()), { name: 'AbortError' });
  assert.deepEqual(calls, { select: 0, list: 1, sign: 0, read: 0, update: 0, remove: 0 });
});
