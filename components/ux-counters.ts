import { hasAnalyticsConsent } from './cookie-consent';
import { destinations, publicPages } from '@/lib/ux';

export function observePage(path: string) {
  if (!publicPages.includes(path) || !hasAnalyticsConsent()) return;
  const device = innerWidth < 768 ? 'phone' : innerWidth < 1100 ? 'tablet' : 'desktop';
  let counts: Record<string, number> = { view: 1 };
  let depth = 0;
  let clicks = 0;
  let frame = 0;
  const add = (key: string) => { counts[key] = (counts[key] ?? 0) + 1; };
  function measure() {
    frame = 0;
    if (!hasAnalyticsConsent()) return;
    const seen = (scrollY + innerHeight) / document.documentElement.scrollHeight;
    for (const threshold of [25, 50, 75, 90]) {
      if (threshold > depth && seen >= threshold / 100) {
        add('reach' + threshold);
        depth = threshold;
      }
    }
  }
  function scroll() { if (!frame) frame = requestAnimationFrame(measure); }
  function flush() {
    if (!hasAnalyticsConsent() || !Object.keys(counts).length) return;
    const body = JSON.stringify({ path, device, counts, consent: 'v2' });
    counts = {};
    void fetch('/api/ux', {
      method: 'POST', body, keepalive: true, credentials: 'omit', referrerPolicy: 'origin',
      headers: { 'Content-Type': 'application/json' },
    }).catch(() => {});
  }
  function record(event: MouseEvent) {
    if (!hasAnalyticsConsent() || clicks >= 40 || !(event.target instanceof Element)) return;
    const el = event.target;
    if (el.closest('form,input,textarea,select,[contenteditable],.cookie-consent,.analytics-choices,dialog,iframe')) return;
    clicks++;
    if (event.detail > 0) {
      const x = Math.min(7, Math.max(0, Math.floor(event.pageX * 8 / document.documentElement.scrollWidth)));
      const y = Math.min(19, Math.max(0, Math.floor(event.pageY * 20 / document.documentElement.scrollHeight)));
      add('cell' + (8 * y + x));
    }
    const link = el.closest('a[href]');
    if (link instanceof HTMLAnchorElement) {
      if (link.hasAttribute('data-project-inquiry')) {
        const area = link.closest('.sticky') ? 'sticky' : link.closest('main') ? 'main' : link.closest('footer') ? 'footer' : 'header';
        add('inquiry-' + area);
      } else if (link.protocol === 'mailto:') add('email');
      else if (link.origin !== location.origin) add('outside');
      else if (link.pathname === path && link.hash) add('jump');
      else if (destinations.includes(link.pathname)) add('to:' + link.pathname);
    } else add(el.closest('button,summary,[role=button]') ? 'control' : 'background');
  }
  function visibility() { if (document.visibilityState === 'hidden') flush(); }
  measure();
  addEventListener('scroll', scroll, { passive: true });
  addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', visibility);
  document.addEventListener('click', record, true);
  return (discard = false) => {
    cancelAnimationFrame(frame);
    removeEventListener('scroll', scroll);
    removeEventListener('pagehide', flush);
    document.removeEventListener('visibilitychange', visibility);
    document.removeEventListener('click', record, true);
    if (!discard) flush();
    counts = {};
  };
}
