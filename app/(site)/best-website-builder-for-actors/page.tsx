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
  description: 'Compare Wix and Squarespace with Carrd and Web For Actors. Choose a one-page reel, a portfolio of productions or a site that imports your credits.',
  index: true,
});

const builders = [
  {
    name: 'Web For Actors', fit: 'Keeping credits current',
    detail: 'Start here if your résumé changes after every booking. The free site can import your credits, headshots and reels. A paid plan lets you connect your domain.',
    tradeoff: 'Check the renewal price before subscribing. Web For Actors runs limited-time promotions.',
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
    detail: 'Put a headshot, a reel, a résumé link and your contact details on one page. Pro Standard includes custom domains and forms. At $19 a year, that’s $38 for two years if the rate stays the same. You buy the domain separately.',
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
    dateModified: '2026-12-19',
    citation: [
      'https://www.webforactors.com/',
      'https://www.webforactors.com/plans',
      'https://support.squarespace.com/hc/en-us/articles/210295778-Building-a-portfolio-site',
      'https://www.wix.com/website-template/view/html/2312',
      'https://carrd.com/pro',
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
              <p>For one headshot, a reel and a contact link, start with Carrd. For imported credits, try Web For Actors. Choose Squarespace for a page per production, or Wix if you also teach classes.</p>
              <div className={styles.actions}>
                <a className="link" href="#compare-builders">Compare four builders ↓</a>
                <a className="link" href="#alternatives">Switching from Wix or Squarespace? ↓</a>
                <a className="link" href="#carrd-example">See the Carrd mobile example ↓</a>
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
          <p className={styles.deck}>We reviewed each provider’s published features. The editing tasks below are tests you can try with your own materials.</p>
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
        <section id="alternatives" className={`wrap ${styles.switching}`}>
          <h2>What’s a good alternative to Wix or Squarespace for actors?</h2>
          <div className={styles.grid}>
            <div>
              <h3>If you’re leaving Wix</h3>
              <p>If you only use your acting résumé page, try rebuilding it in Carrd. Put your best scene beside your headshot and give your agent a clear contact link. If students book classes through your site, test that booking process before you switch.</p>
            </div>
            <div>
              <h3>If you’re leaving Squarespace</h3>
              <p>If you’re tired of updating a page for every production, try importing your credits into Web For Actors. Check that the newest role and billing are correct. If each project needs its own gallery, keeping your current layout may save you work.</p>
            </div>
          </div>
          <p className={styles.check}><strong>Before you cancel your old plan,</strong> save your original photos and résumé, check who manages your domain and email, and open the links on your casting profiles. Test those same links on your phone after the move.</p>
          <Link className="link" href="/actor-website-cost#compare">Compare two years of fees with a $499 build →</Link>
        </section>
        <section id="carrd-example" aria-labelledby="carrd-example-title" className={`wrap ${styles.switching}`}>
          <h2 id="carrd-example-title">From an actor portfolio to a one-page Carrd site</h2>
          <div className={styles.caseStudy}>
            <div>
              <p>We rebuilt part of <Link className="link" href="/examples/keshia-sophia-jean">Keshia Sophia Jean’s portfolio</Link> in Carrd’s free editor. We started with a blank page, her theatrical headshot and the same two links she shares with casting.</p>
              <ol>
                <li><strong>Headshot.</strong> We uploaded the original photo and widened Carrd’s crop to keep her hair and shoulders in frame.</li>
                <li><strong>Reel.</strong> We copied her YouTube link into the text “Watch my reel.” This layout opens the video on YouTube. If you want visitors to stay on the page, try Carrd’s Video element instead.</li>
                <li><strong>Résumé.</strong> We linked “View my résumé” to her existing Actors Access résumé. She can update her credits there without retyping them in Carrd.</li>
              </ol>
              <p><strong>What would switching cost?</strong> This mobile preview cost $0. To use your own domain, Carrd lists Pro Standard at $19 per year, plus whatever your registrar charges. Keep your current site and email running while you test the new page.</p>
            </div>
            <figure>
              <Image src="/assets/img/carrd-actor-mobile.jpg" width={388} height={653} sizes="(max-width: 480px) 80vw, 270px" alt="Carrd mobile preview with Keshia’s reel and résumé links above her theatrical headshot" />
              <figcaption>Our December 19 test in Carrd’s mobile preview. Both links fit above the portrait.</figcaption>
            </figure>
          </div>
        </section>
        <section className="band">
          <div className={`wrap ${styles.service}`}>
            <div>
              <h2>Prefer to have your site built for you?</h2>
              <p>Solta Site builds your actor website for $499 once. Hosting and two updates a year are included. You pay for your domain separately. See how Keshia Sophia Jean brings her reel, four headshot looks and Actors Access résumé together on one site.</p>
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

        <SourceList reviewed="December 19, 2026" sources={[
          { name: 'Web For Actors', href: 'https://www.webforactors.com/', note: 'Actor-specific website builder that imports credits, headshots and reels and offers a free starter site.' },
          { name: 'Web For Actors premium plans', href: 'https://www.webforactors.com/plans', note: 'Documents custom-domain, email and paid-plan features.' },
          { name: 'Squarespace portfolio websites', href: 'https://support.squarespace.com/hc/en-us/articles/210295778-Building-a-portfolio-site', note: 'Squarespace explains how to organize projects and images in a portfolio.' },
          { name: 'Wix personal website templates', href: 'https://www.wix.com/website-template/view/html/2312', note: 'Wix includes an Acting Resume template for actors, performers and models with video, gallery and contact features.' },
          { name: 'Carrd Pro features', href: 'https://carrd.com/pro', note: 'Carrd lists custom domain and form support by plan.' },
        ]} />
      </main>
      <SiteFooter />
    </div>
  );
}
