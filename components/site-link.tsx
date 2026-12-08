import Link from 'next/link';
import type { ComponentProps } from 'react';

// Browsing a guide should not download every linked guide and portfolio demo.
// Preserve client-side navigation. Callers can still opt into prefetch for a primary action.
export default function SiteLink(props: ComponentProps<typeof Link>) {
  return <Link prefetch={false} {...props} />;
}
