'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export const CONSENT_KEY = 'soltasite_consent_v2';
export const ANALYTICS_STORAGE_KEY = 'soltasite_search_attribution_v1';

type Consent = 'accepted' | 'declined' | null;

function privacySignal() {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

function readConsent(): Consent {
  if (typeof window === 'undefined') return null;
  try {
    if (privacySignal()) return 'declined';
    const value = localStorage.getItem(CONSENT_KEY);
    if (value === 'accepted' || value === 'declined') return value;
    // A prior refusal stands. The new heatmap needs a fresh opt-in.
    return localStorage.getItem('soltasite_consent_v1') === 'declined' ? 'declined' : null;
  } catch { return 'declined'; }
}

export function hasAnalyticsConsent() {
  return readConsent() === 'accepted';
}

export function AnalyticsChoices() {
  return <button type="button" className="analytics-choices" onClick={() => window.dispatchEvent(new Event('soltasite:choices'))}>Analytics choices</button>;
}

export function CookieConsent() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [editing, setEditing] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function sync() {
      const consent = readConsent();
      setBlocked(privacySignal());
      setOpen(!consent);
      if (consent !== 'accepted') {
        try { sessionStorage.removeItem(ANALYTICS_STORAGE_KEY); } catch {}
        window.dispatchEvent(new Event('soltasite:analytics-declined'));
      }
    }
    function show() {
      trigger.current = document.activeElement as HTMLElement;
      setEditing(true);
      setOpen(true);
      requestAnimationFrame(() => panel.current?.focus());
    }
    function storage(event: StorageEvent) {
      if (event.key === CONSENT_KEY || event.key === null) sync();
    }
    sync();
    window.addEventListener('storage', storage);
    window.addEventListener('soltasite:choices', show);
    return () => {
      window.removeEventListener('storage', storage);
      window.removeEventListener('soltasite:choices', show);
    };
  }, []);

  function choose(next: Exclude<Consent, null>) {
    const wasEnabled = hasAnalyticsConsent();
    try {
      localStorage.setItem(CONSENT_KEY, next);
      localStorage.removeItem('soltasite_consent_v1');
    } catch { next = 'declined'; }
    if (next === 'declined' || !hasAnalyticsConsent()) {
      try { sessionStorage.removeItem(ANALYTICS_STORAGE_KEY); } catch {}
      window.dispatchEvent(new Event('soltasite:analytics-declined'));
    } else if (!wasEnabled) {
      window.dispatchEvent(new Event('soltasite:analytics-accepted'));
    }
    setOpen(false);
    setEditing(false);
    trigger.current?.focus();
  }

  if (!open || pathname === '/insights') return null;
  return (
    <aside ref={panel} tabIndex={-1} className="cookie-consent" role="dialog" aria-label="Cookie and analytics choices">
      <div className="cookie-consent__copy">
        <strong>Optional analytics</strong>
        {blocked ? <p>Your browser’s Global Privacy Control signal keeps analytics off.</p> : (
          <p>May we measure visits, traffic sources, clicks, scroll depth and checkout activity to improve our site? We use session storage and grouped heatmaps. No session recordings. Change your choice in the footer.</p>
        )}
        <a href="/privacy">Privacy details</a>
        {editing && !blocked && <p>Analytics are currently {hasAnalyticsConsent() ? 'on' : 'off'}.</p>}
      </div>
      <div className="cookie-consent__actions">
        <button type="button" className="cookie-consent__decline" onClick={() => choose('declined')}>{blocked ? 'Close' : 'Decline'}</button>
        {!blocked && <button type="button" className="cookie-consent__accept" onClick={() => choose('accepted')}>Accept</button>}
      </div>
    </aside>
  );
}
