import type { Metadata } from 'next';
import { SiteHeader, SiteFooter } from '@/components/site-shell';
import { AnalyticsChoices } from '@/components/cookie-consent';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/privacy',
  title: 'Privacy | Solta Site',
  description: 'How Solta Site uses project information and optional analytics.',
});

export default function Page() {
  return <>
    <SiteHeader mode="simple" />
    <main className="wrap py-16" id="main">
      <article className="max-w-[740px] space-y-6">
        <h1>Privacy</h1>
        <p className="lead">You can browse Solta Site and ask about a website with optional analytics turned off.</p>
        <AnalyticsChoices />
        <h2>Project information</h2>
        <p>We use the name, email, photos, résumé, footage and other materials you provide to reply, build your site and manage reviews and updates. Stripe handles card details. We use providers for hosting, storage, email, payment and spam protection. Services that deliver and protect the site may process technical information such as IP addresses.</p>
        <h2>Optional analytics</h2>
        <p>If you accept, we use first-party analytics to understand how visitors find us and which pages lead to project inquiries. We record a random session ID, page and landing paths, referral host, campaign tags and actions such as starting checkout. A checkout reference can connect a consenting session to a completed order.</p>
        <p>When you use the inquiry button, we add a removable reference to your email subject so we can match a received message to the page and traffic source. Opening an email draft does not send it.</p>
        <p>On public marketing pages, we also count clicks by approximate page region, link destination, screen size group and how far down the page visitors reach. We store these as daily totals in Supabase, separately from session records. We do not record sessions, keystrokes, form contents or exact click coordinates. Heatmaps are off on checkout, order, upload and portfolio demo pages.</p>
        <h2>Your choices</h2>
        <p>We store your preference in this browser. If you accept, we keep attribution in session storage for this tab. Declining stops new optional tracking and clears that session storage. It does not erase earlier records. You can change your choice using Analytics choices in the footer. A Global Privacy Control signal keeps optional analytics off.</p>
        <p>We do not use advertising cookies or cross-site tracking. Turnstile may use necessary browser storage for spam protection on protected forms.</p>
        <p>To ask about your information or request a copy or deletion, email <a className="link" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p>
      </article>
    </main>
    <SiteFooter compact />
  </>;
}
