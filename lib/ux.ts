import pages from './public-pages.json' with { type: 'json' };

// Adding a sitemap route does not enroll it in heatmaps without an explicit flag.
export const publicPages = pages.filter(page => page.heatmap === true).map(page => page.path);
export const destinations = [...publicPages, '/examples/maya', '/examples/devon', '/examples/keshia-sophia-jean', '/start'];
export const uxMetrics = new Set([
  'view', 'reach25', 'reach50', 'reach75', 'reach90', 'jump', 'email', 'outside', 'control', 'background',
  'inquiry-header', 'inquiry-main', 'inquiry-sticky', 'inquiry-footer',
  ...destinations.map(path => 'to:' + path),
  ...Array.from({ length: 160 }, (_, i) => 'cell' + i),
]);
