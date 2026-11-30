import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/actor-website-examples',
  title: '3 Actor Website Examples for Film, Commercials and Theatre | Solta Site',
  description: 'Explore a working film actor’s portfolio and two demo sites for commercial and theatre actors. Compare how each presents headshots, reels, credits and contact details.',
  index: true,
});

const examples = [
  {
    name: 'Maya Ortiz',
    label: 'Comedy and commercial · represented',
    image: '/assets/img/maya-7.jpg',
    alt: 'Bright actor website example for a comedy and commercial performer',
    body: 'A bright, personality-led layout with the actor front and center, followed by reel, credits, headshots and representation.',
    href: '/examples/maya',
  },
  {
    name: 'Devon Hale',
    label: 'Stage and screen · represented',
    image: '/assets/img/devon-7.jpg',
    alt: 'Minimal actor website example for a stage and screen performer',
    body: 'A quieter editorial layout for a performer whose theatre and screen credits need room to breathe without hiding the reel.',
    href: '/examples/devon',
  },
];

export default function ActorWebsiteExamplesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Actor Website Examples',
    url: `${siteConfig.origin}/actor-website-examples`,
    description: 'One real client actor website and two fictional design examples, plus practical guidance on what an actor portfolio website should include.',
    isPartOf: { '@id': `${siteConfig.origin}/#organization` },
  };

  return (
    <div className="solta-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main">
        <section className="wrap sec" style={{ paddingTop: '72px' }}>
          <div style={{ maxWidth: '860px' }}>
            <h1>3 actor website examples for film, commercial and theatre work</h1>
            <p className="lead">Start with Keshia Sophia Jean’s portfolio to see how an independent film actor presents her reel while seeking representation. Then explore two demo sites: Maya’s for comedy and commercial work, and Devon’s for stage and screen.</p>
          </div>
        </section>

        <section className="wrap sec" style={{ paddingTop: 0 }}>
          <div className="examples">
            <article className="ex">
              <div className="tile">
                <div className="mini">
                  <div className="bar"><i></i><i></i><i></i><span>keshiajean.com</span></div>
                  <div className="shot" style={{ background: '#1C1412' }}>
                    <Image
                      src="/assets/img/keshia-sophia-jean-desktop-hero.jpg"
                      alt="Keshia Sophia Jean's actor website on desktop: her name in a handwritten script beside a smiling headshot."
                      width={2880}
                      height={1800}
                      sizes="(max-width: 860px) 258px, 310px"
                      style={{ objectFit: 'cover', objectPosition: '50% 50%' }}
                    />
                  </div>
                </div>
              </div>
              <div>
                <div className="cap">Real client site · Seeking representation</div>
                <h2 style={{ fontSize: '34px', paddingTop: '8px' }}>Keshia Sophia Jean</h2>
                <p className="p">Actor · Independent film · Los Angeles and Las Vegas</p>
                <p className="p">Keshia pairs her name with one headshot at the top. An agent can go straight to her reel, then open the gallery to compare four headshot looks before opening her full resume on Actors Access.</p>
                <Link className="link" href="/examples/keshia-sophia-jean" target="_blank" rel="noopener noreferrer">View the site <span className="ar" aria-hidden="true">→</span></Link>
              </div>
            </article>
            {examples.map((example) => (
              <article className="ex" key={example.name}>
                <div className="tile" style={{ overflow: 'hidden' }}>
                  <Image
                    src={example.image}
                    alt={example.alt}
                    width={1200}
                    height={1800}
                    sizes="(max-width: 860px) 90vw, 380px"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%' }}
                  />
                </div>
                <div>
                  <div className="cap">{example.label}</div>
                  <h2 style={{ fontSize: '34px', paddingTop: '8px' }}>{example.name}</h2>
                  <p className="p">{example.body}</p>
                  <Link className="link" href={example.href}>Open the example <span className="ar" aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </section>

                <section className="band">
          <div className="wrap sec">
            <div style={{ maxWidth: '900px' }}>
              <div className="cap">What these examples have in common</div>
              <h2 style={{ paddingTop: '10px' }}>What to borrow for your own actor website</h2>
              <p className="lead">Try each example on your phone. From the opening screen, find a clip, look up one credit and see who handles inquiries. Repeat those three steps on your own portfolio. If someone has to open your resume just to find your email, give contact its own link.</p>
              <div className="ctas" style={{ paddingTop: '18px' }}>
                <Link className="link" href="/what-to-put-on-an-actor-website">See the full actor website checklist <span className="ar" aria-hidden="true">→</span></Link>
                <Link className="link" href="/actor-website-cost">See what actor websites cost <span className="ar" aria-hidden="true">→</span></Link>
                <Link className="link" href="/acting-portfolio-website">How to build an acting portfolio <span className="ar" aria-hidden="true">→</span></Link>
                <Link className="link" href="/what-casting-directors-need-from-actor-website">What casting directors need from an actor website <span className="ar" aria-hidden="true">→</span></Link>
                <Link className="link" href="/actor-website-vs-instagram">Actor website vs Instagram <span className="ar" aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap sec">
          <div style={{ maxWidth: '900px' }}>
            <div className="cap">Choosing a direction</div>
            <h2 style={{ paddingTop: '10px' }}>Which layout fits your acting portfolio?</h2>
            <p className="lead">If you’re submitting for screen roles, put a clip near your headshot so someone who recognizes you can watch you act. For theatre submissions, leave room to scan roles, productions and venues. If you work across both, give your reel and stage credits separate links near the top.</p>
            <p className="p">That is how Solta Site works: you send the materials, we build the site around the performer, and it goes live on your domain. You do not spend a weekend learning a website builder.</p>
            <p className="p">Looking for the service itself? <Link href="/actor-website-design">See our actor website design service →</Link></p>
            <p className="p">Want the site to support name-based search too? <Link href="/actor-seo">Read the SEO for actors guide →</Link></p>
            <div className="ctas" style={{ paddingTop: '24px' }}>
              <Link className="btn" href="/start">Start your site · $499 <span className="ar" aria-hidden="true">→</span></Link>
              <Link className="link" href="/">See what is included <span className="ar" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
