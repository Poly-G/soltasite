import { AnalyticsChoices } from '@/components/cookie-consent';
import { ProjectLink } from '@/components/project-link';
import Link from '@/components/site-link';
import { siteConfig } from '@/lib/site-config';

export function Logo({ dark = false }: { dark?: boolean }) {
  return <Link className={`logo${dark ? ' d' : ''}`} href="/" aria-label={`${siteConfig.name} home`}><span>{siteConfig.name}</span></Link>;
}

export function SiteHeader({ mode = 'landing' }: { mode?: 'landing' | 'checkout' | 'materials' | 'simple' }) {
  return <header className="nav wrap">
    <div className="l"><Logo /><span className="cap">For actors</span></div>
    {mode === 'landing' ? <ProjectLink className="btn sm" /> : null}
    {mode === 'checkout' ? <span className="cap">Secure checkout by Stripe</span> : null}
    {mode === 'materials' ? <span className="cap max-[600px]:max-w-44 max-[600px]:text-right">Step 2 of 2 · Your materials</span> : null}
  </header>;
}

const resources = [
  ['/do-actors-need-a-website', 'Do actors need a website?'],
  ['/what-to-put-on-an-actor-website', 'Website checklist'],
  ['/actor-website-examples', 'Examples'],
  ['/acting-portfolio-website', 'Portfolio guide'],
  ['/best-website-builder-for-actors', 'Best builders'],
  ['/what-casting-directors-need-from-actor-website', 'Casting guide'],
  ['/actor-website-vs-instagram', 'Website vs Instagram'],
  ['/actor-seo', 'SEO for actors'],
  ['/actor-website-design', 'Website design'],
] as const;

const legal = [
  ['/privacy', 'Privacy'],
  ['/accessibility', 'Accessibility'],
  ['/terms', 'Terms'],
] as const;

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const mail = <a className={compact ? 'underline' : 'mail'} href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>;
  const copyright = <>© 2026 {siteConfig.name}</>;
  if (compact) return (
    <footer className="ink">
      <div className="wrap footbar">
        <span>soltasite.com · {mail}</span>
        <span>
          <AnalyticsChoices />
          {legal.map(([href, label]) => <span key={href}> · <Link href={href}>{label}</Link></span>)}
          {' · '}{copyright}
        </span>
      </div>
    </footer>
  );
  return (
    <footer className="ink">
      <div className="wrap foot">
        <Logo dark />
        <div className="tag">soltasite.com · Actor websites, built for you.</div>
        {mail}
        <nav className="links" aria-label="Actor resources">
          {resources.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav className="links" aria-label="Legal">
          <AnalyticsChoices />
          {legal.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="copy">{copyright}</div>
      </div>
    </footer>
  );
}

export function StickyStart() {
  return <div className="sticky"><ProjectLink className="btn full" /></div>;
}
