import { expect, test } from '@playwright/test';

const guides = [
  'acting-portfolio-website', 'actor-seo', 'actor-website-builder',
  'actor-website-examples', 'actor-website-vs-instagram', 'actor-website-vs-linktree',
  'do-actors-need-a-website', 'what-casting-directors-need-from-actor-website',
  'what-to-put-on-an-actor-website',
];

for (const width of [360, 900, 1440]) {
  test(`guide navigation, canonicals and readable layouts at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of guides) {
      await page.goto('/' + slug);
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://soltasite.com/' + slug);
      const nav = page.getByRole('navigation', { name: 'In this guide' });
      await expect(nav.locator('a[href^="#"]')).toHaveCount(3);
      await expect(nav.locator('a[href="/actor-website-design"]')).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      if (slug === 'actor-website-examples') {
        const previews = page.locator('main .tile img');
        await expect(previews).toHaveCount(3);
        for (const preview of await previews.all()) {
          await preview.scrollIntoViewIfNeeded();
          await preview.evaluate((img: HTMLImageElement) => img.decode());
        }
      }
      const problems = await page.evaluate(() => {
        const issues: string[] = [];
        if (document.documentElement.scrollWidth > innerWidth) issues.push('page overflow');
        for (const a of document.querySelectorAll<HTMLAnchorElement>('main nav a[href^="#"]')) {
          if (document.querySelectorAll(a.hash).length !== 1) issues.push(a.hash);
        }
        for (const el of document.querySelectorAll('main table, main .ex, main .card, main h1')) {
          if (el.scrollWidth > el.clientWidth + 1) issues.push(el.className || el.tagName);
        }
        return issues;
      });
      expect(problems, slug).toEqual([]);
    }
  });
}

test('scrolling the guide leaves other pages unloaded until navigation', async ({ page }) => {
  const prefetched: string[] = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.searchParams.has('_rsc')) prefetched.push(url.pathname);
  });
  await page.goto('/actor-website-vs-linktree');
  await page.getByRole('button', { name: 'Decline', exact: true }).click();
  const design = page.locator('footer a[href="/actor-website-design"]');
  await design.scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');
  expect(prefetched).toEqual([]);
  await design.click();
  await expect(page).toHaveURL(/\/actor-website-design$/);
  await expect(page.locator('main h1')).toBeVisible();
});

test('search pages show the same portfolio links and costs they describe', async ({page}) => {
  await page.goto('/actor-website-examples');
  const list = await page.locator('.solta-site > script[type="application/ld+json"]').evaluate(el => JSON.parse(el.textContent!).mainEntity.itemListElement);
  expect(list.map((item: {url: string}) => new URL(item.url).pathname)).toEqual(
    await page.locator('main .tile').evaluateAll(items => items.map(item => item.getAttribute('href'))));
  await page.getByRole('button',{name:'Decline',exact:true}).click();
  await page.locator('a[href="/actor-website-cost#compare"]').click();
  await expect(page.locator('#compare')).toContainText('$360');
  await expect(page.locator('#compare')).toContainText('$600');
  await page.goto('/actor-website-builder');
  await expect(page.locator('main #compare a[href="/actor-website-cost#compare"]')).toBeVisible();
  await page.goto('/actor-website-vs-linktree');
  await expect(page.locator('main a[href="/examples/keshia-sophia-jean"]')).toBeVisible();
});

for (const width of [360, 1440]) {
  test(`builder alternatives and pricing work without JavaScript at ${width}px`, async ({browser}) => {
    const page = await browser.newPage({javaScriptEnabled:false, viewport:{width,height:900}});
    await page.goto('/actor-website-builder');
    await page.locator('main a[href="/best-website-builder-for-actors#alternatives"]').click();
    await expect(page.locator('#alternatives')).toBeInViewport();
    await expect(page.locator('main article')).toHaveCount(4);
    await expect(page.locator('#compare-builders')).toContainText('$38 for two years');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://soltasite.com/best-website-builder-for-actors');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator('#alternatives a[href="/actor-website-cost#compare"]').click();
    await expect(page.locator('#compare')).toBeInViewport();
    await page.close();
  });
}
