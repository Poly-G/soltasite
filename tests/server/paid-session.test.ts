import assert from 'node:assert/strict';
import test from 'node:test';
import type Stripe from 'stripe';
import { verifyPaidSession } from '../../lib/server/paid-session.ts';

const config = { stripePriceId: 'price_test', live: false };
const id = 'cs_test_123456789012';
const line = { quantity: 1, price: { id: config.stripePriceId }, amount_total: 49900, currency: 'usd' };
const session = {
  id, mode: 'payment', status: 'complete', payment_status: 'paid', livemode: false,
  amount_total: 49900, currency: 'usd', metadata: { source_system: 'soltasite', request_id: 'request' },
  client_reference_id: 'request', line_items: { has_more: false, data: [line] },
};

function stripeFor(result: object) {
  const calls: unknown[][] = [];
  const stripe = { checkout: { sessions: {
    retrieve: async (...args: unknown[]) => { calls.push(args); return result; },
  } } } as unknown as Stripe;
  return { stripe, calls };
}

test('one Stripe retrieval verifies the session and its expanded line items', async () => {
  const { stripe, calls } = stripeFor(session);
  assert.equal(await verifyPaidSession(id, config, stripe), session);
  assert.deepEqual(calls, [[id, { expand: ['line_items'] }]]);
});

test('missing, extra, truncated or incorrect line items cannot authorize access', async () => {
  for (const line_items of [
    undefined, { has_more: true, data: [line] }, { has_more: false, data: [] },
    { has_more: false, data: [line, line] },
    ...[{quantity: 2}, {price:{id:'price_other'}}, {currency:'eur'}, {amount_total: 1}]
      .map(change => ({has_more:false, data: [{...line, ...change}]})),
  ]) {
    const { stripe } = stripeFor({ ...session, line_items });
    await assert.rejects(verifyPaidSession(id, config, stripe), { code: 'invalid_order' });
  }
});

test('wrong checkout, request, mode or source fails closed and pending payments stay pending', async () => {
  for (const change of [{id:'wrong'}, {client_reference_id:'other'}, {livemode:true}, {metadata:{source_system:'other'}}]) {
    const { stripe } = stripeFor({ ...session, ...change });
    await assert.rejects(verifyPaidSession(id, config, stripe), { code: 'invalid_order' });
  }
  const { stripe } = stripeFor({ ...session, payment_status: 'unpaid' });
  await assert.rejects(verifyPaidSession(id, config, stripe), { code: 'payment_pending' });
});
