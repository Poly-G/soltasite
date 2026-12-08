import { GuideIntro, GuideComparison } from '@/components/actor-guide';
import { ProjectLink } from '@/components/project-link';
import type { Metadata } from 'next';
import Link from '@/components/site-link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { SourceList } from '@/components/source-list';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/actor-website-vs-linktree',
  title: 'Actor Website vs Linktree: What Should You Send Casting?',
  description: 'Reel request, agent introduction or Instagram bio? See which link to share in each situation and how to use Linktree alongside an actor website.',
  index: true,
});

const rows = [
  ['Main job', 'Route visitors to other links', 'Present your acting materials in one place'],
  ['URL', 'linktr.ee/yourusername', 'Your own domain'],
  ['Reel and headshots', 'Usually linked or embedded as individual items', 'Can be built into the main experience'],
  ['Resume and credits', 'Usually another link to open', 'Can be visible on the page and downloadable'],
  ['Design control', 'Theme and profile customization', 'Full layout and visual direction'],
  ['Best traffic source', 'Social bio and quick sharing', 'Search, referrals, resumes, email signatures and direct sharing'],
];

export default function ActorWebsiteVsLinktreePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Actor Website vs Linktree: What Should You Send Casting?',
    description: 'A practical comparison of Linktree and a dedicated actor website for reels, headshots, resumes, credits and professional contact.',
    mainEntityOfPage: `${siteConfig.origin}/actor-website-vs-linktree`,
    publisher: { '@id': `${siteConfig.origin}/#organization` },
    author: { '@id': `${siteConfig.origin}/#organization` },
    image: `${siteConfig.origin}/opengraph-image`,
    datePublished: '2026-11-04',
    dateModified: '2026-12-07',
    citation: [
      'https://linktr.ee/help/articles/5434130-about-linktree',
      'https://linktr.ee/help/articles/6571689-about-custom-domains',
      'https://linktr.ee/help/articles/5434178-understanding-your-insights',
    ],
  };

  return (
    <div className="solta-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main" className="actor-guide">
        <GuideIntro
          label="Actor website guide"
          title={<>Actor website vs <span className="mark">Linktree</span></>}
          sections={[
            ['compare', 'Compare the two side by side'],
            ['linktree', 'When to use Linktree'],
            ['website', 'When to send your website'],
          ]}
        >
          If a casting notice asks for a reel, send the reel link. Linktree works well for a bio with several destinations. For an agent who wants your full portfolio, a website puts your reel, headshots, résumé and contact details together.
        </GuideIntro>

        <section className="wrap sec">
          <div className="cap">Three common requests</div>
          <h2>Which link should I send?</h2>
          <div className="guide-list">
            <div><h3>“Send a 60-second comedy clip.”</h3>
              <p className="p">Follow the submission instructions first. If links are allowed, send the clip directly. Open it in a private browser window to check that casting can watch without signing in.</p></div>
            <div><h3>“Can I see your work?”</h3>
              <p className="p">Send your portfolio. In <Link href="/examples/keshia-sophia-jean">Keshia’s film portfolio</Link>, an agent can start with her reel, check her headshots and find her résumé from one page.</p></div>
            <div><h3>“Where can I get tickets?”</h3>
              <p className="p">Put the ticket link first on Linktree while the show is running. Keep your portfolio underneath so someone who enjoyed the show can find your work later.</p></div>
          </div>
        </section>

        <section className="wrap sec" id="compare">
          <div style={{ maxWidth: '1040px' }}>
            <div className="cap">Side by side</div>
            <h2 style={{ paddingTop: '10px' }}>What can someone see after one click?</h2>
            <GuideComparison
              label="Actor website vs Linktree"
              headings={['Feature', 'Linktree', 'Actor website']}
              rows={rows}
            />
          </div>
        </section>

        <section className="band" id="linktree">
          <div className="wrap sec">
            <div style={{ maxWidth: '980px' }}>
              <div className="cap">When Linktree makes sense</div>
              <h2 style={{ paddingTop: '10px' }}>It is useful when the visitor already knows what they want to click.</h2>
              <div className="cols2" style={{ marginTop: '36px' }}>
                <div className="card pad">
                  <h3>Your traffic is mostly social</h3>
                  <p className="p">A link-in-bio page is built for the moment when someone taps your profile and needs quick routes to several destinations.</p>
                </div>
                <div className="card pad">
                  <h3>You have lots of separate destinations</h3>
                  <p className="p">If your main goal is sending people to IMDb, a casting profile, a current project, social accounts and another website, a compact link hub is convenient.</p>
                </div>
                <div className="card pad">
                  <h3>You want fast self-service changes</h3>
                  <p className="p">Linktree lets you reorder and update links without rebuilding a website, which is useful when the destinations change often.</p>
                </div>
                <div className="card pad">
                  <h3>You care about link-click analytics</h3>
                  <p className="p">Linktree includes Insights for views, clicks and traffic sources, with the amount of history and detail depending on the plan.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap sec" id="website">
          <div style={{ maxWidth: '940px' }}>
            <div className="cap">When an actor website makes more sense</div>
            <h2 style={{ paddingTop: '10px' }}>It is better when the visitor should understand you before clicking anywhere else.</h2>
            <div className="guide-list">
              <div>
                <h3>You want your reel visible immediately</h3>
                <p className="p">A dedicated site can put your strongest clip next to your name and current headshot instead of making the visitor choose a separate reel link first.</p>
              </div>
              <div>
                <h3>You want one professional destination</h3>
                <p className="p">Someone can see your headshots, credits, resume, representation and contact information without bouncing through several services.</p>
              </div>
              <div>
                <h3>You want your own domain</h3>
                <p className="p">Linktree currently uses a linktr.ee username URL and does not support replacing it with a custom domain. A dedicated website can live directly at your name or professional domain.</p>
              </div>
              <div>
                <h3>You want the site to be part of what people find when they search your name</h3>
                <p className="p">A dedicated site gives search engines a page centered on you, with your name, materials and professional context in one crawlable destination.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap sec">
            <div style={{ maxWidth: '940px' }}>
              <div className="cap">You can use both</div>
              <h2 style={{ paddingTop: '10px' }}>Keep one permanent link on your résumé.</h2>
              <p className="lead">Print your own domain on your résumé and put it in your email signature. Use your social bio for links that change with each project. That way, an old résumé can still lead someone to your newest reel.</p>
              <p className="p"><Link href="/actor-website-cost">Compare two years of website costs</Link> or <Link href="/actor-website-examples">open three actor portfolios</Link>.</p>
            </div>
          </div>
        </section>

        <SourceList reviewed="November 4, 2026" sources={[
          { name: 'Linktree: about Linktree', href: 'https://linktr.ee/help/articles/5434130-about-linktree', note: 'Linktree describes itself as a link-in-bio page for collecting links, content and profile destinations in one URL.' },
          { name: 'Linktree: custom domains', href: 'https://linktr.ee/help/articles/6571689-about-custom-domains', note: 'Linktree states that profiles use linktr.ee URLs and that custom domains are not supported.' },
          { name: 'Linktree: Insights', href: 'https://linktr.ee/help/articles/5434178-understanding-your-insights', note: 'Linktree documents profile views, link clicks, traffic sources and plan-dependent analytics history.' },
        ]} />

        <section className="wrap sec" style={{ paddingTop: 0 }}>
          <div className="close">
            <div className="circ"></div>
            <div className="in">
              <h2>Want one link for your acting work?</h2>
              <p className="lead">Solta Site builds your actor website around your headshots, reel, resume, credits and contact, puts it on your domain and includes hosting for $499 once.</p>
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
