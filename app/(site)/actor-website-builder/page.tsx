import { GuideIntro, GuideComparison } from '@/components/actor-guide';
import { ProjectLink } from '@/components/project-link';
import type { Metadata } from 'next';
import Link from '@/components/site-link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/actor-website-builder',
  title: 'Actor Website Builder or Designer? Compare Costs | Solta Site',
  description: 'Compare DIY subscriptions with a $499 actor website built for you. See who edits your reel, handles hosting and updates your headshots after launch.',
  index: true,
});

const rows = [
  ['DIY actor website builder', 'You choose and edit the site yourself', 'Usually monthly or annual', 'Best if you want hands-on control'],
  ['General website builder', 'You adapt a broader template system', 'Usually monthly or annual', 'Best if your site also needs business features'],
  ['Done-for-you actor website', 'A designer builds around your materials', 'One-time or project fee', 'Best if you want the site without building it yourself'],
];

export default function ActorWebsiteBuilderPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Actor Website Builder vs Done-for-You Design',
    description: 'A practical comparison of actor website builders, general website builders and done-for-you actor website design.',
    mainEntityOfPage: `${siteConfig.origin}/actor-website-builder`,
    publisher: { '@id': `${siteConfig.origin}/#organization` },
    author: { '@id': `${siteConfig.origin}/#organization` },
    image: `${siteConfig.origin}/opengraph-image`,
    datePublished: '2026-10-31',
    dateModified: '2026-12-07',
  };

  return (
    <div className="solta-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main" className="actor-guide">
        <GuideIntro
          label="Actor website builder guide"
          title={<>Build your actor website or <span className="mark">hire a designer?</span></>}
          sections={[
            ['compare', 'Compare costs and responsibilities'],
            ['work', 'What you’ll do yourself'],
            ['service', 'What Solta Site handles'],
          ]}
        >
          Choose an actor website builder if you want to swap clips and credits yourself. Hire a designer if you want to send your materials and review a finished portfolio. Solta Site charges $499 once for design, hosting and two updates a year. You pay for your domain separately.
        </GuideIntro>

        <section className="wrap sec" id="compare">
          <div style={{ maxWidth: '1000px' }}>
            <h2>How does an actor website builder compare with a designer?</h2>
            <GuideComparison
              label="Build your actor website or hire a designer?"
              headings={['Option', 'Who builds it', 'Typical payment model', 'Best fit']}
              rows={rows}
            />
            <p className="p" style={{ marginTop: '24px' }}>A $15 monthly plan costs $360 over two years. A $25 plan costs $600. These examples exclude domain fees and extras. <Link href="/actor-website-cost#compare">Compare the two-year totals with a $499 build</Link>.</p>
          </div>
        </section>

        <section className="band">
          <div className="wrap sec">
            <div style={{ maxWidth: '940px' }}>
              <div className="cap">What actor website builders do well</div>
              <h2 style={{ paddingTop: '10px' }}>What do you get with a DIY builder?</h2>
              <div className="cols2" style={{ marginTop: '36px' }}>
                <div className="card pad">
                  <h3>Templates and sections</h3>
                  <p className="p">A builder can give you a structure for headshots, reels, credits, resumes and contact information without writing code.</p>
                </div>
                <div className="card pad">
                  <h3>Fast publishing</h3>
                  <p className="p">Already have credits online? Web For Actors can import them. For a one-page reel and contact link, try Carrd. <Link href="/best-website-builder-for-actors#alternatives">See how they compare with Wix and Squarespace</Link>.</p>
                </div>
                <div className="card pad">
                  <h3>Self-service updates</h3>
                  <p className="p">If you enjoy managing your own site, a builder gives you direct control when a headshot, reel or credit changes.</p>
                </div>
                <div className="card pad">
                  <h3>Lower starting price</h3>
                  <p className="p">Subscription builders often cost less upfront than hiring someone, especially if you are comfortable doing the design work yourself.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap sec" id="work">
          <div style={{ maxWidth: '940px' }}>
            <div className="cap">What a builder still leaves to you</div>
            <h2 style={{ paddingTop: '10px' }}>What will you need to do yourself?</h2>
            <div className="guide-list">
              <div>
                <h3>Choosing the visual direction</h3>
                <p className="p">You decide which template, fonts, spacing, image crops and page structure actually fit your type and materials.</p>
              </div>
              <div>
                <h3>Prioritizing the content</h3>
                <p className="p">You decide what goes above the fold, where the reel lives, which credits matter and how much biography is enough.</p>
              </div>
              <div>
                <h3>Testing mobile layouts</h3>
                <p className="p">A template can be responsive and still need judgment. Headshots, text, embeds and buttons all need to read well on a small screen.</p>
              </div>
              <div>
                <h3>Keeping the subscription and site current</h3>
                <p className="p">Most builders are ongoing services, so the site stays live while the plan stays active and you continue managing the content.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap sec">
            <div style={{ maxWidth: '960px' }}>
              <div className="cap">Before you pay for a plan</div>
            <h2 style={{ paddingTop: '10px' }}>Try one headshot, one clip and one credit.</h2>
            <p className="lead">Open a template on your phone. Check the crop on your headshot, play the clip with sound and read the role and production name without zooming. Then replace the clip. If that last step feels easy, a builder may suit you.</p>
            <p className="p">If you change your reel every month, compare the cost of those edits with a self-service plan. If you usually update your headshots and credits twice a year, those changes fit within Solta Site’s included updates.</p>
            <p className="p"><Link href="/best-website-builder-for-actors">Compare individual builders</Link> or <Link href="/actor-website-examples">try the mobile test on three actor websites</Link>.</p>
            </div>
          </div>
        </section>

        <section className="wrap sec" id="service">
          <div style={{ maxWidth: '940px' }}>
            <div className="cap">The Solta Site approach</div>
            <h2 style={{ paddingTop: '10px' }}>What your actor website designer handles</h2>
            <p className="lead">Send us your headshots, reel, résumé, credits and contact details. We design your portfolio, test it on mobile and connect it to your domain.</p>
            <div className="cols2" style={{ marginTop: '36px' }}>
              <div className="card pad dark">
                <div className="cap">One-time</div>
                <h3>$499</h3>
                <p className="p">Hosting is included. There is no monthly hosting fee from Solta Site.</p>
              </div>
              <div className="card pad">
                <h3>5 business days</h3>
                <p className="p">Once we have the materials, the site is built, reviewed through two consolidated rounds of changes and prepared for your domain.</p>
              </div>
              <div className="card pad">
                <h3>Two updates a year included</h3>
                <p className="p">You do not need to learn a page editor just because you get a new headshot or change representation.</p>
              </div>
              <div className="card pad">
                <h3>Your domain</h3>
                <p className="p">The professional address stays in your name instead of being tied to a temporary platform URL.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: 0 }}>
          <div style={{ maxWidth: '900px' }}>
            <div className="cap">Compare the next step</div>
            <h2 style={{ paddingTop: '10px' }}>Want to see what the finished version can look like?</h2>
            <div className="ctas" style={{ paddingTop: '24px' }}>
              <Link className="link" href="/actor-website-examples">Actor website examples <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/actor-website-cost">Actor website cost breakdown <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/what-to-put-on-an-actor-website">Actor website checklist <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/actor-website-vs-linktree">Actor website vs Linktree <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/do-actors-need-a-website">Do actors need a website? <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/actor-seo">SEO for actors <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/acting-portfolio-website">How to make an acting portfolio website <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/best-website-builder-for-actors">Best website builders for actors <span className="ar" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: 0 }}>
          <div className="close">
            <div className="circ"></div>
            <div className="in">
              <h2>Want us to build your portfolio?</h2>
              <p className="lead">Solta Site builds your actor website for you for $499 once.</p>
              <div className="ctas">
                <ProjectLink />
                <Link className="link" href="/actor-website-design">See the service details <span className="ar" aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
