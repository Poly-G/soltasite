import 'server-only';
import Stripe from 'stripe';
import type { CommerceConfig } from './config';

export { checkDatabaseError, database } from './database';

export function stripeClient(config: CommerceConfig) {
  return new Stripe(config.stripeSecret, { timeout: 10_000, maxNetworkRetries: 1 });
}
