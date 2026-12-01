import { ProjectLink } from '@/components/project-link';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/actor-website-cost',
  title: 'How Much Does an Actor Website Cost? | Solta Site',
  description: 'Compare DIY and done-for-you actor website costs. See what Solta Site’s $499 build includes and what you could spend on your domain and updates after launch.',
  index: true,
});

const rows = [
  ['DIY website builder', 'Lower upfront cost', 'You build and maintain it yourself', 'Usually recurring'],
  ['Done-for-you custom designer', 'Higher upfront cost', 'Designer builds it for you', 'Often hosting or maintenance too'],
  ['Solta Site', '$499 once', 'Send your materials and review the design', 'Domain renewal and any extra updates'],
];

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
      <main id="main">
        <section className="wrap sec" style={{ paddingTop: '72px' }}>
          <div style={{ maxWidth: '900px' }}>
            <div className="eyebrow">Actor website cost</div>
            <h1>How much does an actor website cost?</h1>
            <p className="lead">Solta Site charges $499 to build and host your actor website. You pay for your domain separately. To compare that with a DIY builder or a custom quote, add up the build, hosting, domain and edits over the same two years.</p>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: 0 }}>
          <div style={{ maxWidth: '980px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '680px' }}>
              <thead>
                <tr>
                  {['Option', 'Upfront cost', 'Your time', 'Ongoing cost'].map((heading) => (
                    <th key={heading} style={{ textAlign: 'left', padding: '16px 14px', borderBottom: '1px solid var(--line)' }}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => <td key={cell} style={{ padding: '18px 14px', borderBottom: '1px solid var(--line)', verticalAlign: 'top' }}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="band">
          <div className="wrap sec">
            <div style={{ maxWidth: '900px' }}>
              <div className="cap">The three common ways to pay</div>
              <h2 style={{ paddingTop: '10px' }}>What changes the price?</h2>
              <div className="cols2" style={{ marginTop: '36px' }}>
                <div className="card pad">
                  <h3>DIY website builders</h3>
                  <p className="p">The cash cost can look low because you pay by the month or year. The tradeoff is your time: choosing a template, laying out pages, resizing photos, embedding your reel, connecting a domain and keeping everything current.</p>
                </div>
                <div className="card pad">
                  <h3>Custom web designers</h3>
                  <p className="p">A designer can create something more tailored, but custom projects usually cost more upfront. Depending on the provider, hosting, maintenance, edits and additional pages may be separate charges.</p>
                </div>
                <div className="card pad">
                  <h3>Done-for-you actor websites</h3>
                  <p className="p">This sits between the two: a site built around the materials actors actually use, without paying for a full custom-agency engagement or spending your own weekend inside a site builder.</p>
                </div>
                <div className="card pad dark">
                  <div className="cap">Solta Site</div>
                  <h3>What would I pay in year two?</h3>
                  <p className="p">Say you send new headshots in March and replace your reel in July. Those are your two included updates for the year. Your only cost that year is your domain renewal at your registrar’s rate. If you request a third update in October, add $29. Hosting is included.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

                <section className="wrap sec">
          <div style={{ maxWidth: '900px' }}>
            <div className="cap">Compare the total, not just the headline price</div>
            <h2 style={{ paddingTop: '10px' }}>Before you compare actor website prices, check what the price actually includes.</h2>
            <ul className="p" style={{ paddingLeft: '20px', display: 'grid', gap: '10px', marginTop: '24px' }}>
              <li>Is hosting included or billed separately?</li>
              <li>Who owns and renews the domain?</li>
              <li>Are mobile layouts included?</li>
              <li>How many revision rounds are included?</li>
              <li>What happens when your headshots, reel or representation changes?</li>
              <li>Are there extra charges for pages, photos or video embeds?</li>
            </ul>
            <p className="p">For the content itself, use the <Link href="/what-to-put-on-an-actor-website">actor website checklist →</Link></p>
            <p className="p">Still comparing how to build it? <Link href="/actor-website-builder">Compare DIY builders with done-for-you design →</Link></p>
            <p className="p">Choosing a platform? <Link href="/best-website-builder-for-actors">Compare the best website builders for actors →</Link></p>
            <p className="p">Using a link-in-bio page now? <Link href="/actor-website-vs-linktree">See actor website vs Linktree →</Link></p>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: 0 }}>
          <div className="close">
            <div className="circ"></div>
            <div className="in">
              <h2>Want the site without learning a website builder?</h2>
              <p className="lead">Send us your materials. We build it around you and put it live on your domain.</p>
              <p className="p">Want the full service details first? <Link href="/actor-website-design">See our actor website design service →</Link></p>
              <div className="ctas">
                <ProjectLink />
                <Link className="link" href="/actor-website-examples">See actor website examples <span className="ar" aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
