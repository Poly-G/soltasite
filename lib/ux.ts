// Only public editorial pages are eligible for heatmaps. Never collect URL parameters or DOM text.
export const publicPages = [
  '/', '/actor-website-examples', '/actor-website-cost', '/what-to-put-on-an-actor-website',
  '/do-actors-need-a-website', '/actor-website-design', '/actor-website-builder', '/actor-seo',
  '/actor-website-vs-linktree', '/acting-portfolio-website', '/best-website-builder-for-actors',
  '/what-casting-directors-need-from-actor-website', '/actor-website-vs-instagram',
];
export const destinations = [...publicPages, '/examples/maya', '/examples/devon', '/examples/keshia-sophia-jean', '/start'];
export const uxMetrics = new Set([
  'view', 'reach25', 'reach50', 'reach75', 'reach90', 'jump', 'email', 'outside', 'control', 'background',
  'inquiry-header', 'inquiry-main', 'inquiry-sticky', 'inquiry-footer',
  ...destinations.map(path => 'to:' + path),
  ...Array.from({ length: 160 }, (_, i) => 'cell' + i),
]);
