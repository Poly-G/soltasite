import type { MetadataRoute } from 'next';
import { canonicalUrl, isProductionDeployment } from '@/lib/seo';
import pages from '@/lib/public-pages.json';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProductionDeployment) return [];
  return pages.map(({ path, lastModified }) => ({ url: canonicalUrl(path), lastModified }));
}
