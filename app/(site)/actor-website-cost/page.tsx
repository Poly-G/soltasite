import { ProjectLink } from '@/components/project-link';
import type { Metadata } from 'next';
import Link from '@/components/site-link';
import Image from 'next/image';
import styles from './cost.module.css';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/actor-website-cost',
  title: 'Actor Website Cost: DIY vs. a $499 Build | Solta Site',
  description: 'Compare subscriptions and custom quotes with a $499 actor website. Hosting and two updates a year are included. See what you pay separately for your domain.',
  index: true,
});

export default function ActorWebsiteCostPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'How Much Does an Actor Website Cost?',
    url: `${siteConfig.origin}/actor-website-cost`,
    description: 'A practical guide to actor website costs, recurring fees and what performers should expect to pay.',
    isPartOf: { '@id': `${siteConfig.origin}/#organization` },
    about: { '@id': `${siteConfig.origin}/#service` },
  };

  return (
    <div className="solta-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main" className={styles.page}>
        <section className={styles.hero}>
          <div className={`wrap ${styles.heroGrid}`}>
            <div>
              <h1>How much does an actor website <span className="mark">cost?</span></h1>
              <p className={styles.lead}>Solta Site charges $499 once for the build, hosting and two updates each year. You pay for your domain separately. Compare that with a DIY subscription or a custom quote below.</p>
              <div className={styles.actions}>
                <a className="btn" href="#compare">Compare your options ↓</a>
                <Link className="link" href="/actor-website-design">Explore the $499 build</Link>
              </div>
            </div>
            <figure className={styles.sample}>
              <Link href="/examples/keshia-sophia-jean">
                <Image src="/assets/img/keshia-sophia-jean-desktop-hero.jpg" alt="Keshia Sophia Jean’s portfolio homepage with her headshot and handwritten name" width={2880} height={1800} sizes="(max-width: 760px) 90vw, 460px" />
              </Link>
              <figcaption><Link href="/examples/keshia-sophia-jean">Keshia Sophia Jean’s actor website <span aria-hidden="true">→</span></Link></figcaption>
            </figure>
          </div>
        </section>
        <section id="compare" className={`wrap ${styles.section}`}>
          <h2>Three ways to build your site</h2>
          <div className={styles.options}>
            {[
              { name: 'DIY builder', price: 'Subscription', work: 'Choose a template, resize photos, embed your reel and maintain the site yourself.', ongoing: 'Monthly or annual plan plus any domain fees.' },
              { name: 'Custom designer', price: 'By quote', work: 'Brief the designer and review the work. Ask how many revisions the quote includes.', ongoing: 'Check the quote for hosting, maintenance and future edits.' },
              { name: 'Solta Site', price: '$499 once', work: 'Send your headshots, reel, résumé and credits. We build the site and you review it.', ongoing: 'Hosting and two updates a year included. Pay for your domain separately.' },
            ].map(option => (
              <article key={option.name} className={styles.option}>
                <h3>{option.name}</h3><p className={styles.price}>{option.price}</p>
                <dl><dt>Your part</dt><dd>{option.work}</dd><dt>After launch</dt><dd>{option.ongoing}</dd></dl>
              </article>
            ))}
          </div>
        </section>
        <section className={`wrap ${styles.example}`}>
          <div className={styles.ledger}>
            <div><h2>What would I pay in year two?</h2><p>Say you change your headshots in March and your reel in July. With Solta Site, your only bill that year is your domain renewal, unless you ask for another update.</p></div>
            <dl>
              <div><dt>Hosting</dt><dd>Included</dd></div>
              <div><dt>Headshot and reel updates</dt><dd>Both included</dd></div>
              <div><dt>Domain renewal</dt><dd>Registrar’s rate</dd></div>
              <div><dt>Optional third update</dt><dd>$29</dd></div>
            </dl>
          </div>
        </section>
        <section className={`wrap ${styles.end}`}>
          <div><h2>Before you choose</h2><p>Compare prices over two years. Ask who owns the domain, who tests the mobile layout, how many revisions you get and what extra pages or media will cost.</p>
            <nav aria-label="Actor website guides" className={styles.links}>
              <Link href="/actor-website-builder">DIY vs. done-for-you</Link>
              <Link href="/best-website-builder-for-actors">Compare website builders</Link>
              <Link href="/what-to-put-on-an-actor-website">Materials checklist</Link>
              <Link href="/actor-website-vs-linktree">Actor website vs. Linktree</Link>
            </nav>
          </div>
          <div className={styles.contact}><h2>Want us to build it?</h2><p>Tell us about your work and whether you already have a domain.</p><div className={styles.actions}><ProjectLink /><Link className="link" href="/actor-website-examples">See actor portfolios</Link></div></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
