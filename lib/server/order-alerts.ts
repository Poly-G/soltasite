import type { Database } from './database.ts';
import { deliverOrder, type Destination } from './order-delivery.ts';

const outbox = 'soltasite_commerce_outbox';
type Send = typeof deliverOrder;

// Stripe redelivers unsuccessful webhooks. A lease prevents concurrent deliveries;
// the receiver's permanent order key covers lost responses and expired leases.
export async function notifyPaidOrder(db: Database, id: string, send: Send = deliverOrder) {
  const { data: order, error } = await db.from('soltasite_orders')
    .select('livemode,payment_status,stripe_payment_intent_id').eq('id', id).single();
  if (error || !order) throw new Error('order_read');
  if (!order.livemode || order.payment_status !== 'paid') return;

  const result = await db.from(outbox).select('id,destination,status,attempts,next_attempt_at')
    .eq('order_id', id).eq('event_type', 'v1.order.paid');
  if (result.error || !result.data || result.data.length !== 2) throw new Error('missing_order_alerts');

  const deliveries = await Promise.allSettled(result.data.map(async row => {
    if (row.status === 'delivered' || row.status === 'cancelled') return;
    const destination: Destination = row.destination;
    if (destination !== 'kp' && destination !== 'email') throw new Error('destination');
    const attempts = row.attempts + 1;
    const now = Date.now();
    if (row.attempts > 0 && Date.parse(row.next_attempt_at) > now) throw new Error('leased');
    const claim = await db.from(outbox).update({
      attempts, next_attempt_at: new Date(now + 30000).toISOString(), last_error_code: null,
    }).eq('id', row.id).eq('attempts', row.attempts).eq('status', row.status).select('id').maybeSingle();
    if (claim.error || !claim.data) throw new Error('lease_conflict');

    let delivered = false;
    try {
      await send(destination, id, order.stripe_payment_intent_id);
      delivered = true;
    } finally {
      // Refunds cancel pending/failed rows. Never overwrite a cancellation or a newer lease.
      const saved = await db.from(outbox).update(delivered
        ? { status: 'delivered', delivered_at: new Date().toISOString() }
        : { status: 'failed', last_error_code: 'alert_unconfirmed', next_attempt_at: new Date().toISOString() }
      ).eq('id', row.id).eq('attempts', attempts).eq('status', row.status).select('id').maybeSingle();
      if (saved.error || !saved.data) throw new Error('receipt_write');
    }
  }));
  if (deliveries.some(r => r.status === 'rejected')) throw new Error('order_alert_pending');
}
