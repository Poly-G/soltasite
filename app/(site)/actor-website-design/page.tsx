import { ProjectLink } from '@/components/project-link';
import type { Metadata } from 'next';
import styles from './design.module.css';
import Image from 'next/image';
import Link from '@/components/site-link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/actor-website-design',
  title: 'Web Design for Actors | $499 with Hosting | Solta Site',
  description: 'Hire an actor website designer to put your reel, headshots and résumé on your own domain. $499 once, with hosting and two updates a year. See a live portfolio.',
  index: true,
});

export default function ActorWebsiteDesignPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Actor website design',
    serviceType: 'Website design for actors',
    offers: {
      '@type': 'Offer', price: '499', priceCurrency: 'USD',
      url: `${siteConfig.origin}/actor-website-design#package`,
      description: 'Website design, hosting and two updates per year. Domain registration and renewal are separate.',
    },
    provider: { '@id': `${siteConfig.origin}/#organization` },
    areaServed: 'US',
    url: `${siteConfig.origin}/actor-website-design`,
    description: 'Done-for-you actor website design with headshots, reel, resume, credits and professional contact information.',
  };

  return (
    <div className="solta-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main" className={styles.page}>
        <section className="band">
          <div className={`wrap ${styles.hero}`}>
            <div>
              <h1>Web design <span className="mark">for actors.</span></h1>
              <p className={styles.lead}>Your actor website designer builds around your reel, headshots and credits. Pay $499 once for design and hosting. Your domain is separate.</p>
              <div className={styles.actions}><ProjectLink /><a className="link" href="#package">What’s included ↓</a></div>
              {process.env.SOLTASITE_COMMERCE_ENABLED !== 'true' && <p className={styles.note}>The inquiry button opens an email draft. Tell us your stage name and what you’d like casting to see first.</p>}
            </div>
            <figure className={styles.project}>
              <Link href="/examples/keshia-sophia-jean" aria-label="Open Keshia Sophia Jean’s portfolio">
                <Image src="/assets/img/keshia-sophia-jean-desktop-hero.jpg" alt="Keshia’s actor website pairs her smiling headshot with her handwritten name." width={2880} height={1800} sizes="(max-width: 760px) 92vw, 520px" />
              </Link>
              <figcaption><Link className="link" href="/examples/keshia-sophia-jean">Keshia Sophia Jean’s portfolio →</Link><p>Explore her reel, four headshot looks and Actors Access résumé.</p></figcaption>
            </figure>
          </div>
        </section>

        <section id="package" className={`wrap ${styles.package}`}>
          <div>
            <h2>What’s included in the $499?</h2>
            <p className={styles.lead}>Send your headshots, résumé, credits and preferred contact details. Include a reel link if you have one. We handle the layout, mobile testing and launch.</p>
            <Link className="link" href="/what-to-put-on-an-actor-website">See the materials checklist →</Link>
          </div>
          <dl className={styles.terms}>
            <dt>Design, build and hosting</dt><dd>One payment covers the build and hosting. We put the site live within five business days after we receive your materials.</dd>
            <dt>Your domain</dt><dd>You own it and pay registration and renewal separately. We connect your current domain or help you set up a new one.</dd>
            <dt>Two rounds of revisions</dt><dd>Review your site before launch and send your changes together in each round.</dd>
            <dt>Can I start without a reel?</dt><dd>Yes. We can launch with your headshots and résumé. Email us the link when your first reel is ready and we’ll add it at no charge.</dd>
            <dt>Updates after launch</dt><dd>Email <a className="link" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> to replace headshots, swap an existing reel or change your representation details. Two updates per year are included. Additional updates are $29 each.</dd>
          </dl>
        </section>

        <section className={`wrap ${styles.next}`}>
          <div className={styles.callout}>
            <div><h2>Ready to build your actor site?</h2><p>{process.env.SOLTASITE_COMMERCE_ENABLED === 'true'
              ? 'Pay $499, then send your materials. We’ll send a private preview within three business days of receiving them.'
              : 'Tell us about your work and whether you already have a domain.'}</p></div>
            <ProjectLink />
          </div>
          <nav aria-label="Actor website guides" className={styles.guides}>
            <Link className="link" href="/actor-website-examples">Browse actor website examples</Link>
            <Link className="link" href="/actor-website-builder">Compare DIY and done-for-you</Link>
            <Link className="link" href="/actor-website-cost">Compare website costs</Link>
            <Link className="link" href="/do-actors-need-a-website">Do actors need a website?</Link>
          </nav>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
