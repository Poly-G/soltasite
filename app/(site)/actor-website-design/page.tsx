import { ProjectLink } from '@/components/project-link';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/actor-website-design',
  title: 'Actor Website Design · Built for You for $499 Once | Solta Site',
  description: 'Done-for-you actor website design with your headshots, reel, resume, credits and contact details on your own domain. Built in 5 business days for $499 once.',
  index: true,
});

export default function ActorWebsiteDesignPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Actor website design',
    serviceType: 'Website design for actors',
    provider: { '@id': `${siteConfig.origin}/#organization` },
    areaServed: 'US',
    url: `${siteConfig.origin}/actor-website-design`,
    description: 'Done-for-you actor website design with headshots, reel, resume, credits and professional contact information.',
  };

  return (
    <div className="solta-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main">
        <section className="band">
          <div className="wrap sec cols2" style={{ alignItems: 'center', gap: 'clamp(24px, 4vw, 60px)' }}>
            <div>
              <h1 style={{ fontSize: 'clamp(40px, 5vw, 66px)' }}>An actor website built for you. <span className="mark">$499 once.</span></h1>
              <p className="lead" style={{ marginBlock: '20px' }}>Send Solta Site your headshots, reel link, résumé, credits and preferred contact details. We design your portfolio, build it and connect it to your domain. Hosting is included.</p>
              <ProjectLink />
            </div>
            <figure style={{ margin: 0 }}>
              <Image src="/assets/img/keshia-sophia-jean-desktop-hero.jpg" alt="Keshia Sophia Jean’s portfolio homepage with her headshot and handwritten name" width={2880} height={1800} sizes="(max-width: 860px) 92vw, 510px" style={{ width: '100%', height: 'auto', borderRadius: '16px' }} />
              <figcaption style={{ marginTop: '12px' }}><Link className="link" href="/examples/keshia-sophia-jean">Open Keshia Sophia Jean’s portfolio →</Link><p className="p">See her reel, four headshot looks and Actors Access résumé on a real client site.</p></figcaption>
            </figure>
          </div>
        </section>

        <section className="wrap sec">
          <div>
            <div style={{ maxWidth: '960px' }}>
              <div className="cap">What you get</div>
              <h2 style={{ paddingTop: '10px' }}>What does the $499 cover?</h2>
              <div className="cols2" style={{ marginTop: '36px' }}>
                <div className="card pad" style={{ background: 'var(--soft)' }}>
                  <div className="cap">One-time</div>
                  <h3>$499</h3>
                  <p className="p">You pay once for the build. Hosting is included, with no monthly hosting fee from Solta Site.</p>
                </div>
                <div className="card pad">
                  <h3>Your own domain</h3>
                  <p className="p">You own the domain and pay its registration and renewal separately. If you already own one, we connect it. If you need one, we help you set it up.</p>
                </div>
                <div className="card pad">
                  <h3>Two rounds of changes</h3>
                  <p className="p">You review the site before launch and get two consolidated rounds of changes to make sure the final direction feels right.</p>
                </div>
                <div className="card pad">
                  <h3>Two updates a year included</h3>
                  <p className="p">Email contact@soltasite.com when you have new headshots, a reel or a representation change. Two updates a year are included. Additional updates are $29 each.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap sec">
          <div style={{ maxWidth: '940px' }}>
            <div className="cap">Not a generic actor template</div>
            <h2 style={{ paddingTop: '10px' }}>Different actors should not all look the same online.</h2>
            <p className="lead">A film and television actor may need a darker cinematic presentation. A commercial actor may need something brighter and more personality-forward. A theatre actor may need more room for credits and training.</p>
            <p className="p">The core material can stay simple while the visual direction changes around the performer. That is why our examples look different even though they solve the same basic problem.</p>
            <div className="ctas" style={{ paddingTop: '24px' }}>
              <Link className="link" href="/actor-website-examples">Browse actor website examples <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/what-to-put-on-an-actor-website">See the actor website checklist <span className="ar" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: 0 }}>
          <div style={{ maxWidth: '940px' }}>
            <div className="cap">Why done-for-you?</div>
            <h2 style={{ paddingTop: '10px' }}>You can build a website yourself. You do not have to.</h2>
            <div className="cols2" style={{ marginTop: '32px' }}>
              <div className="card pad">
                <h3>DIY builder</h3>
                <p className="p">You choose the template, crop images, build pages, connect the domain, test mobile layouts and keep paying the platform while the site is live.</p>
              </div>
              <div className="card pad" style={{ background: 'var(--soft)' }}>
                <h3>Solta Site</h3>
                <p className="p">You send the materials. We make the design decisions, build the site, connect the domain and get it live.</p>
              </div>
            </div>
            <div className="ctas" style={{ paddingTop: '24px' }}>
              <Link className="link" href="/actor-website-cost">See the actor website cost breakdown <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/do-actors-need-a-website">Not sure you need one yet? <span className="ar" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: 0 }}>
          <div className="close">
            <div className="circ"></div>
            <div className="in">
              <h2>Ready to put your work online?</h2>
              <p className="lead">Built for you and live on your domain in 5 business days after we have your materials.</p>
              <div className="ctas">
                <ProjectLink />
                <Link className="link" href="/actor-website-examples">See the examples <span className="ar" aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
