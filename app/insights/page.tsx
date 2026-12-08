import type { Metadata } from 'next';
import { Insights } from './viewer';

export const metadata: Metadata = {
  title: { absolute: 'Site insights | Solta Site' },
  robots: { index: false, follow: false },
};

export default function Page() { return <Insights />; }
