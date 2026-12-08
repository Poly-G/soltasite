import type Stripe from 'stripe';
import type { CommerceConfig } from './config.ts';
import { ApiError } from './errors.ts';
import { ORDER_AMOUNT, ORDER_CURRENCY, SOURCE_SYSTEM } from './policies.ts';

export async function verifyPaidSession(sessionId: string, config: Pick<CommerceConfig, 'live' | 'stripePriceId'>, stripe: Stripe): Promise<Stripe.Checkout.Session> {
  if (!/^cs_(test_|live_)?[A-Za-z0-9]{10,255}$/.test(sessionId)) throw new ApiError(400, 'invalid_session', 'This checkout link is not valid.');
  const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ['line_items'] });
  if (session.mode !== 'payment' || session.status !== 'complete' || session.payment_status !== 'paid') {
    throw new ApiError(409, 'payment_pending', 'We are still checking your payment.');
  }
  if (session.id !== sessionId || session.livemode !== config.live || session.currency !== ORDER_CURRENCY || session.amount_total !== ORDER_AMOUNT ||
      session.metadata?.source_system !== SOURCE_SYSTEM || !session.metadata.request_id ||
      session.client_reference_id !== session.metadata.request_id) throw new ApiError(403, 'invalid_order', 'This checkout is not for this order.');
  const lines = session.line_items;
  if (!lines || lines.has_more !== false || lines.data.length !== 1 || lines.data[0].quantity !== 1 ||
      lines.data[0].price?.id !== config.stripePriceId || lines.data[0].amount_total !== ORDER_AMOUNT ||
      lines.data[0].currency !== ORDER_CURRENCY) throw new ApiError(403, 'invalid_order', 'This checkout is not for this order.');
  return session;
}
