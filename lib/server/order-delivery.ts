import { createPrivateKey, randomBytes, sign } from 'node:crypto';

export type Destination = 'kp' | 'email';
const origins = { kp: 'https://kp-duty.vercel.app', email: 'https://kp-mail.vercel.app' };

export async function deliverOrder(destination: Destination, order: string, payment: string) {
  const origin = origins[destination];
  const key = createPrivateKey({
    key: Buffer.from(process.env.SOLTASITE_ORDER_SIGNING_KEY ?? '', 'base64'), type: 'pkcs8', format: 'der',
  });
  const message = ['soltasite.v1', destination, Date.now(), randomBytes(16).toString('hex'), order, payment].join(':');
  const signature = sign(null, Buffer.from(message), key).toString('base64url');
  const response = await fetch(origin + '/api/integrations/soltasite/orders', {
    method: 'POST', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(8000),
    headers: { 'Content-Type': 'application/json', Origin: origin, 'X-KP-Mail-Request': '1' },
    body: JSON.stringify({ message, signature }),
  });
  const receipt = await response.json().catch(() => null);
  if (!response.ok || receipt?.ok !== true ||
      (order === 'probe' ? receipt.probe !== true : receipt.order !== order)) {
    const reason = /^[a-z_]{1,24}$/.test(receipt?.reason) ? receipt.reason : 'invalid_receipt';
    throw new Error(destination + ' ' + response.status + ' ' + reason);
  }
}
