// A production build must not replace the inquiry flow with a broken or mismatched checkout.
if (process.env.VERCEL_ENV === 'production' && process.env.SOLTASITE_COMMERCE_ENABLED === 'true') {
  const { commerceConfig } = await import('../lib/server/config.ts');
  const { ORDER_AMOUNT, ORDER_CURRENCY } = await import('../lib/server/policies.ts');
  const { default: Stripe } = await import('stripe');
  const config = commerceConfig();
  if (!config.live || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
    throw new Error('Live checkout configuration incomplete.');
  }
  const stripe = new Stripe(config.stripeSecret, { timeout: 8000, maxNetworkRetries: 1 });
  const price = await stripe.prices.retrieve(config.stripePriceId).catch(() => {
    throw new Error('Could not verify the live Stripe price. Check the price ID and Prices read access.');
  });
  if (!price.livemode || !price.active || price.type !== 'one_time' ||
      price.unit_amount !== ORDER_AMOUNT || price.currency !== ORDER_CURRENCY) {
    throw new Error('Expected an active, one-time $499 USD live price.');
  }
  console.log('Verified live one-time $499 USD Stripe price. No payment created.');
}

// Optional release check only. Neither receiver sends mail or creates a task for a probe.
if (process.env.VERCEL_ENV === 'production' && process.env.SOLTASITE_VERIFY_ORDER_ALERTS === 'true') {
  const { deliverOrder } = await import('../lib/server/order-delivery.ts');
  const results = await Promise.allSettled(['kp','email'].map(async dest => {
    await deliverOrder(dest, 'probe', 'readiness');
    console.log('Verified order alert receiver ' + dest);
  }));
  for (const result of results) {
    if (result.status === 'rejected') console.error('Order alert check failed', result.reason.message);
  }
  if (results.some(result => result.status === 'rejected')) throw new Error('Order alert receivers unavailable');
}
