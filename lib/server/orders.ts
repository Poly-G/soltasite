import 'server-only';
import { cookies } from 'next/headers';
import { commerceConfig, type CommerceConfig } from './config';
import { database, stripeClient } from './clients';
import type { Database } from './database';
import { ApiError, unavailable } from './errors';
import { ACCESS_COOKIE, ACCESS_SECONDS, signOrderAccess, verifyOrderAccess } from './policies';
import { verifyPaidSession } from './paid-session';

function paidOrders(db: Database, live: boolean) {
  return db.from('soltasite_orders').select('id,name')
    .eq('payment_status', 'paid').eq('livemode', live);
}

export async function loadPaidOrder(sessionId: string, config: CommerceConfig) {
  const session = await verifyPaidSession(sessionId, config, stripeClient(config));
  const { data, error } = await paidOrders(database(config), config.live)
    .eq('stripe_session_id', session.id).maybeSingle();
  if (error) unavailable();
  return data; // Only the signed webhook can create this row.
}

export function createOrderAccessCookie(orderId: string, config: CommerceConfig) {
  return { name: ACCESS_COOKIE, value: signOrderAccess(orderId, config.orderAccessSecret),
    httpOnly: true, secure: true, sameSite: 'lax' as const, path: '/', maxAge: ACCESS_SECONDS };
}

async function authorizedId(config: CommerceConfig) {
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  return token ? verifyOrderAccess(token, config.orderAccessSecret) : null;
}

export async function loadAuthorizedPaidOrder() {
  const config = commerceConfig();
  const id = await authorizedId(config);
  if (!id) return null;
  const { data, error } = await paidOrders(database(config), config.live).eq('id', id).maybeSingle();
  if (error) unavailable();
  return data;
}

export async function requirePaidOrder(orderId: string, config: CommerceConfig, db: Database) {
  const denied = () => new ApiError(403, 'order_access_required', 'Open the materials link from your checkout confirmation.');
  if (await authorizedId(config) !== orderId) throw denied();
  // Re-check payment on each write so refunds immediately revoke access.
  const { data, error } = await paidOrders(db, config.live).eq('id', orderId).maybeSingle();
  if (error) unavailable();
  if (!data) throw denied();
}
