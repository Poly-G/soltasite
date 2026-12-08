# Solta Site purchase alerts

After Stripe signature, product and payment checks, the webhook commits the order and both outbox rows in one transaction. Only paid live orders in production trigger delivery. There is no timer, cron job or browser polling. The older KP_SYNC_ENABLED flag does not control these purchase alerts.

- KP Duty creates one high-priority To Do for Poly under Solta, with a unique soltasite:order:<uuid>:paid reference. The owner is the configured SOLTASITE_TASK_OWNER_ID or the existing Poly-only KP_SEO_OWNER_USER_ID. The task identifies the automated source and retains the Stripe payment link even if refunded later. Check current payment status before fulfillment.
- KP Mail uses the regular Solta Works account to send an internal owner email. Its durable soltasite-paid-<uuid> request key prevents a second send after a lost acknowledgement. A sent receipt means SMTP acceptance. Inbox placement is separate.
- Materials submission events are outside this flow. Private files, customer details and payment credentials stay out of both payloads. Refunds cancel outstanding work, but cannot recall email or remove a task that has already been created.

## Operations

Solta Site signs each destination, timestamp, random nonce, order UUID and payment reference using its production-only Ed25519 key SOLTASITE_ORDER_SIGNING_KEY (base64 PKCS8). Both /api/integrations/soltasite/orders receivers pin the public key, accept a two-minute window and deduplicate by order. Rotate by deploying overlapping verification keys first. SOLTASITE_VERIFY_ORDER_ALERTS=true enables a signed, read-only check of both receivers on a production build. It never creates a task or sends email.

Each destination claims its own row with a conditional update and a 30-second lease. The webhook returns 503 on unconfirmed work so Stripe can retry the original event. Payment is already committed and access does not depend on notification success. Delivered destinations are skipped. After retries are exhausted, inspect Stripe webhook delivery and the individual outbox rows. Check KP Mail Sent and SMTP status before resolving uncertain mail manually. Never change the key to force a resend. Resend the original Stripe event only after correcting the cause. A confirmed or ambiguous SMTP attempt is not automatically repeated.
