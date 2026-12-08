import { ProjectLink } from '@/components/project-link';
import type { Metadata } from 'next';
import Image from 'next/image';
import styles from './comparison.module.css';
import Link from '@/components/site-link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { SourceList } from '@/components/source-list';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/best-website-builder-for-actors',
  title: 'Best Website Builder for Actors? 4 Compared | Solta Site',
  description: 'Compare Wix, Squarespace, Carrd and Web For Actors for reels, headshots and credits. Try three quick edits before you commit to a subscription.',
  index: true,
});

const builders = [
  {
    name: 'Web For Actors', fit: 'Keeping credits current',
    detail: 'Start here if your résumé changes after every booking. The free site can import your credits, headshots and reels. A paid plan lets you connect your domain.',
    tradeoff: 'Check the plan if you also need email or a separate coaching business.',
    test: 'Compare an imported credit with the role and billing on your résumé.',
  },
  {
    name: 'Squarespace', fit: 'A visual project portfolio',
    detail: 'Give each production its own page with a still, your role and a clip. This suits actors who also want to show directing or photography work.',
    tradeoff: 'You choose the layouts and maintain the project pages yourself.',
    test: 'Add a project and see how its images crop on your phone.',
  },
  {
    name: 'Wix', fit: 'Acting alongside a teaching business',
    detail: 'The Acting Resume template has space for a showreel and headshots. You can also build a separate route for students to book a class.',
    tradeoff: 'Extra features take setup. Check which plan includes the booking tools you need.',
    test: 'See how quickly a casting director can find your reel and a student can find your class.',
  },
  {
    name: 'Carrd', fit: 'A simple one-page website',
    detail: 'Put a headshot, a reel, a résumé link and your contact details on one page. Pro Standard supports custom domains and contact forms.',
    tradeoff: 'A long list of productions or several reels can make one page hard to skim.',
    test: 'Open the page on a phone. Can someone play your reel and reach your agent without hunting?',
  },
];

export default function BestWebsiteBuilderForActorsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Best Website Builder for Actors: Wix, Squarespace, Carrd and Web For Actors',
    description: 'A practical comparison of Web For Actors, Squarespace, Wix and Carrd for actor websites.',
    mainEntityOfPage: `${siteConfig.origin}/best-website-builder-for-actors`,
    publisher: { '@id': `${siteConfig.origin}/#organization` },
    author: { '@id': `${siteConfig.origin}/#organization` },
    image: `${siteConfig.origin}/opengraph-image`,
    datePublished: '2026-11-04',
    dateModified: '2026-12-07',
    citation: [
      'https://www.webforactors.com/',
      'https://www.webforactors.com/plans',
      'https://support.squarespace.com/hc/en-us/articles/210295778-Building-a-portfolio-site',
      'https://www.wix.com/website-template/view/html/2312',
      'https://carrd.co/pro',
    ],
  };

  return (
    <div className="solta-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main" className={styles.guide}>
        <section className={styles.intro}>
          <div className={`wrap ${styles.hero}`}>
            <div>
              <h1>What’s the best website builder for <span className="mark">actors?</span></h1>
              <p>Compare four ways to put your reel, headshots and credits online. Start with the part of your portfolio you’ll update most often.</p>
              <div className={styles.actions}>
                <a className="link" href="#compare-builders">Compare four builders ↓</a>
                <Link className="link" href="/actor-website-design">Hire an actor website designer for $499 →</Link>
              </div>
            </div>
            <aside aria-labelledby="preview-test" className={styles.tip}>
              <h2 id="preview-test">Try this before you pay</h2>
              <ul>
                <li>Add your latest credit.</li>
                <li>Swap in a new headshot.</li>
                <li>Play your reel on your phone.</li>
              </ul>
              <p>Check the renewal price for your own domain, too.</p>
            </aside>
          </div>
        </section>
        <section id="compare-builders" className={`wrap ${styles.section}`}>
          <h2>Four builders, side by side</h2>
          <p className={styles.deck}>We used each provider’s published features to compare how it handles everyday portfolio updates.</p>
          <div className={styles.grid}>
            {builders.map((builder) => (
              <article key={builder.name} className={styles.builder}>
                <header>
                  <h3>{builder.name}</h3>
                  <p>{builder.fit}</p>
                </header>
                <div className={styles.details}>
                  <p>{builder.detail}</p>
                  <dl>
                    <dt>Tradeoff</dt>
                    <dd>{builder.tradeoff}</dd>
                    <dt>Preview test</dt>
                    <dd>{builder.test}</dd>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="band">
          <div className={`wrap ${styles.service}`}>
            <div>
              <h2>Prefer to have your site built for you?</h2>
              <p>Solta Site builds your actor website for $499 once, with hosting included. See how Keshia Sophia Jean brings her reel, four headshot looks and Actors Access résumé together on one site.</p>
              <div className={styles.actions}>
                <ProjectLink />
                <Link className="link" href="/actor-website-design">Explore the $499 actor website design package →</Link>
              </div>
            </div>
            <figure>
              <Image src="/assets/img/keshia-sophia-jean-desktop-hero.jpg" width={2880} height={1800}
                sizes="(max-width: 760px) 92vw, 440px" alt="Keshia Sophia Jean’s portfolio homepage with her headshot beside her handwritten name" />
              <figcaption><Link className="link" href="/examples/keshia-sophia-jean">Explore Keshia’s portfolio →</Link></figcaption>
            </figure>
          </div>
        </section>
        <nav aria-label="Related actor website guides" className={`wrap ${styles.related}`}>
          <h2>More actor website guides</h2>
          <div className={styles.actions}>
            <Link className="link" href="/actor-website-builder">DIY vs. done-for-you</Link>
            <Link className="link" href="/actor-website-examples">Actor website examples</Link>
            <Link className="link" href="/actor-website-cost">Actor website costs</Link>
            <Link className="link" href="/acting-portfolio-website">Building an acting portfolio</Link>
          </div>
        </nav>

        <SourceList reviewed="November 30, 2026" sources={[
          { name: 'Web For Actors', href: 'https://www.webforactors.com/', note: 'Actor-specific website builder that imports credits, headshots and reels and offers a free starter site.' },
          { name: 'Web For Actors premium plans', href: 'https://www.webforactors.com/plans', note: 'Documents custom-domain, email and paid-plan features.' },
          { name: 'Squarespace portfolio websites', href: 'https://support.squarespace.com/hc/en-us/articles/210295778-Building-a-portfolio-site', note: 'Squarespace explains how to organize projects and images in a portfolio.' },
          { name: 'Wix personal website templates', href: 'https://www.wix.com/website-template/view/html/2312', note: 'Wix includes an Acting Resume template for actors, performers and models with video, gallery and contact features.' },
          { name: 'Carrd Pro features', href: 'https://carrd.co/pro', note: 'Carrd lists custom domain and form support by plan.' },
        ]} />
      </main>
      <SiteFooter />
    </div>
  );
}
