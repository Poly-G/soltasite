import { hasAnalyticsConsent } from './cookie-consent';

// Keep tracking off the navigation and checkout critical paths.
export function sendAnalytics(path: '/api/search-events' | '/api/ux', data: object) {
  if (!hasAnalyticsConsent()) return;
  void fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, consent: 'v2' }),
    keepalive: true,
    credentials: 'omit',
    referrerPolicy: 'origin',
  }).catch(() => {});
}
