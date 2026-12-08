import { GuideIntro } from '@/components/actor-guide';
import { ProjectLink } from '@/components/project-link';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/site-link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = createPageMetadata({
  path: '/actor-website-examples',
  title: '3 Actor Website Examples: Film, Commercial & Theatre Portfolios',
  description: 'Open three actor portfolios on your phone. Compare a film actor’s live site with commercial and theatre demos, from the first headshot to the booking link.',
  index: true,
});

const examples = [
  {
    name: 'Maya Ortiz',
    focus: 'Commercial demo',
    label: 'Comedy and commercial · represented',
    image: '/assets/img/maya-7.jpg',
    alt: 'Bright actor website example for a comedy and commercial performer',
    body: 'Maya’s opening portrait sets the tone for comedy and commercial work. Follow it with a short spot that shows your timing, then give casting a direct route to your agent.',
    href: '/examples/maya',
  },
  {
    name: 'Devon Hale',
    focus: 'Theatre and screen demo',
    label: 'Stage and screen · represented',
    image: '/assets/img/devon-7.jpg',
    alt: 'Minimal actor website example for a stage and screen performer',
    body: 'Devon’s layout gives stage credits room alongside screen work. Try listing the role, production and theatre together so a director can scan your experience before watching a scene.',
    href: '/examples/devon',
  },
];

export default function ActorWebsiteExamplesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: '3 Actor Website Examples',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [
        { name: 'Keshia Sophia Jean · Film portfolio', href: '/examples/keshia-sophia-jean' },
        ...examples.map(e => ({ name: e.name + ' · ' + e.focus, href: e.href })),
      ].map(({name, href}, i) => ({
        '@type': 'ListItem', position: i + 1, name, url: siteConfig.origin + href,
      })),
    },
    url: `${siteConfig.origin}/actor-website-examples`,
    description: 'One real client actor website and two fictional design examples, plus practical guidance on what an actor portfolio website should include.',
    isPartOf: { '@id': `${siteConfig.origin}/#organization` },
  };

  return (
    <div className="solta-site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main" className="actor-guide">
        <GuideIntro
          label="Portfolio gallery"
          title={<>3 actor website <span className="mark">examples</span></>}
          sections={[
            ['portfolios', 'Explore all three portfolios'],
            ['review', 'Check the layout on your phone'],
            ['choose', 'Choose a layout for your work'],
          ]}
        >
          What should an actor website look like? Start with a current headshot and your name. Give visitors a clear route to your reel, résumé and contact details. See how the layout changes with the role you want.
        </GuideIntro>

        <section className="wrap sec" id="portfolios">
          <h2>Choose a portfolio to explore</h2>
          <div className="ctas" style={{ marginBlock: '20px 32px' }}>
            <Link className="link" href="/examples/keshia-sophia-jean">Film portfolio →</Link>
            {examples.map(e => <Link key={e.href} className="link" href={e.href}>{e.focus} →</Link>)}
          </div>
          <div className="examples">
            <article className="ex">
              <Link className="tile" href="/examples/keshia-sophia-jean" aria-label="Open Keshia’s portfolio">
                <div className="mini">
                  <div className="bar"><i></i><i></i><i></i><span>keshiajean.com</span></div>
                  <div className="shot" style={{ background: '#1C1412' }}>
                    <Image
                      src="/assets/img/keshia-sophia-jean-desktop-hero.jpg"
                      alt="Keshia Sophia Jean's actor website on desktop: her name in a handwritten script beside a smiling headshot."
                      width={2880}
                      height={1800}
                      sizes="(max-width: 860px) 85vw, 310px"
                      style={{ objectFit: 'cover', objectPosition: '50% 50%' }}
                    />
                  </div>
                </div>
              </Link>
              <div>
                <div className="cap">Real client site · Seeking representation</div>
                <h2 style={{ fontSize: '34px', paddingTop: '8px' }}>Keshia Sophia Jean</h2>
                <p className="p">Actor · Independent film · Los Angeles and Las Vegas</p>
                <p className="p">Keshia pairs her name with one headshot at the top. An agent can go straight to her reel, then open the gallery to compare four headshot looks before opening her full resume on Actors Access.</p>
                <Link className="link" href="/examples/keshia-sophia-jean">View Keshia’s portfolio <span className="ar" aria-hidden="true">→</span></Link>
              </div>
            </article>
            {examples.map((example) => (
              <article className="ex" key={example.name}>
                <Link className="tile" href={example.href} aria-label={`Open ${example.name}’s demo`}>
                  <Image
                    src={example.image}
                    alt={example.alt}
                    width={1200}
                    height={1800}
                    sizes="(max-width: 860px) 90vw, 380px"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%' }}
                  />
                </Link>
                <div>
                  <div className="cap">{example.label}</div>
                  <h2 style={{ fontSize: '34px', paddingTop: '8px' }}>{example.name}</h2>
                  <p className="p">{example.body}</p>
                  <Link className="link" href={example.href}>Explore {example.name}’s demo <span className="ar" aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="band" id="review">
          <div className="wrap sec">
            <div style={{ maxWidth: '900px' }}>
              <div className="cap">What these examples have in common</div>
              <h2 style={{ paddingTop: '10px' }}>Can someone find your reel, a credit and your contact details?</h2>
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

        <section className="wrap sec" id="choose">
          <div style={{ maxWidth: '900px' }}>
            <div className="cap">Choosing a direction</div>
            <h2 style={{ paddingTop: '10px' }}>Which layout fits your acting portfolio?</h2>
            <p className="lead">If you’re submitting for screen roles, put a clip near your headshot so someone who recognizes you can watch you act. For theatre submissions, leave room to scan roles, productions and venues. If you work across both, give your reel and stage credits separate links near the top.</p>
            <p className="p">Have headshots and a résumé but no reel yet? Lead with your strongest photo and a short list of recent roles. Add a clip when you have one you’re proud to send.</p>
            <p className="p">Planning your budget? <Link href="/actor-website-cost#compare">Compare DIY fees with the $499 build over two years →</Link></p>
            <p className="p">Want help choosing a layout? <Link href="/actor-website-design">See what’s included in a $499 actor website →</Link></p>
            <p className="p">Want the site to support name-based search too? <Link href="/actor-seo">Read the SEO for actors guide →</Link></p>
            <div className="ctas" style={{ paddingTop: '24px' }}>
              <ProjectLink />
              <Link className="link" href="/">See what is included <span className="ar" aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
