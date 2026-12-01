import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';

export function ProjectLink({ className = 'btn' }: { className?: string }) {
  if (process.env.SOLTASITE_COMMERCE_ENABLED === 'true') {
    return <Link className={className} href="/start">Start your site · $499 <span aria-hidden="true">→</span></Link>;
  }
  const subject = encodeURIComponent('Inquiry about a $499 actor website');
  return <a data-project-inquiry="" className={className} href={`mailto:${siteConfig.contactEmail}?subject=${subject}`}>Inquire · $499 <span aria-hidden="true">→</span></a>;
}
