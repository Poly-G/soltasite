import test from 'node:test';
import assert from 'node:assert/strict';
import { createClient } from '@supabase/supabase-js';
import { notifyPaidOrder } from '../../lib/server/order-alerts.ts';

function fixture() {
  const order = { livemode: true, payment_status: 'paid', stripe_payment_intent_id: 'pi_Synthetic1234' };
  const rows = ['kp', 'email'].map(destination => ({
    id: destination, destination, status: 'pending', attempts: 0, next_attempt_at: new Date().toISOString(),
  }));
  const db = createClient('https://fixture.example.test', 'synthetic', {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: async (input, init) => {
      const url = new URL(String(input));
      const q = url.searchParams;
      if (url.pathname.endsWith('/soltasite_orders')) return Response.json(order);
      if (init?.method === 'PATCH') {
        const row = rows.find(r => q.get('id') === 'eq.'+r.id && q.get('status') === 'eq.'+r.status &&
          q.get('attempts') === 'eq.'+r.attempts);
        if (row) Object.assign(row, JSON.parse(String(init.body)));
        return Response.json(row ? [{id:row.id}] : []);
      }
      assert.equal(q.get('event_type'), 'eq.v1.order.paid');
      assert.equal(q.get('order_id'), 'eq.fixture');
      return Response.json(rows);
    }},
  });
  return {db, order, rows};
}

test('if mail is unavailable, retry only mail and leave completed tasks alone', async () => {
  const {db,rows} = fixture();
  const calls: string[] = [];
  const send = async (dest:string) => {
    calls.push(dest);
    if (dest === 'email' && calls.length === 2) throw new Error('unavailable');
  };
  await assert.rejects(notifyPaidOrder(db,'fixture',send), /order_alert_pending/);
  assert.deepEqual(rows.map(r => r.status), ['delivered','failed']);
  await notifyPaidOrder(db,'fixture',send);
  await notifyPaidOrder(db,'fixture',send);
  assert.deepEqual(calls,['kp','email','email']);
  assert.deepEqual(rows.map(r => r.attempts),[1,2]);
});
test('sandbox, refunds and cancelled work never dispatch', async () => {
  const {db,order,rows} = fixture();
  let calls = 0;
  const send = async () => { calls++; };
  order.livemode = false;
  await notifyPaidOrder(db,'fixture',send);
  order.livemode = true;
  order.payment_status = 'refunded';
  await notifyPaidOrder(db,'fixture',send);
  order.payment_status = 'paid';
  rows.forEach(r=>r.status='cancelled');
  await notifyPaidOrder(db,'fixture',send);
  assert.equal(calls,0);
});
test('concurrent webhook retries claim once per destination, expired leases recover', async () => {
  const {db,rows} = fixture();
  rows[0].attempts = 1;
  rows[0].next_attempt_at = new Date(0).toISOString();
  const calls: string[] = [];
  const run = () => notifyPaidOrder(db,'fixture',async dest => { calls.push(dest); });
  await Promise.allSettled([run(),run()]);
  await run();
  assert.deepEqual(calls.sort(),['email','kp']);
  assert.deepEqual(rows.map(r=>r.status),['delivered','delivered']);
});
