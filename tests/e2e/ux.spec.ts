import { expect, test, type Page } from '@playwright/test';

async function observe(page: Page) {
  const events: {path: string; counts?: Record<string, number>}[] = [];
  await page.route(/\/api\/(search-events|ux)$/, route => {
    events.push(route.request().postDataJSON());
    return route.fulfill({status: 202, json: {ok: true}});
  });
  return events;
}

test('a fresh opt-in gates coarse region counts and navigation', async ({page}) => {
  const events = await observe(page);
  await page.addInitScript(() => localStorage.setItem('soltasite_consent_v1','accepted'));
  await page.goto('/actor-website-vs-linktree?private=never-store');
  await page.locator('h1').click();
  await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  expect(events).toEqual([]);
  await page.getByRole('button',{name:'Accept',exact:true}).click();
  await page.locator('main nav a[href="/actor-website-design"]').click();
  await expect.poll(() => events.filter(e => e.counts).length).toBe(1);
  const row = events.find(e => e.counts)!;
  expect(row.path).toBe('/actor-website-vs-linktree');
  expect(row.counts).toMatchObject({view:1, 'to:/actor-website-design':1});
  expect(Object.keys(row.counts!).filter(k => k.startsWith('cell'))).toHaveLength(1);
  expect(JSON.stringify(events)).not.toContain('never-store');
  expect(row).not.toHaveProperty('sessionId');
});

test('withdrawal clears storage and discards unflushed counts', async ({page}) => {
  const events = await observe(page);
  await page.goto('/');
  await page.getByRole('button',{name:'Accept',exact:true}).click();
  await expect.poll(() => events.length).toBe(1);
  await page.locator('h1').click();
  await page.locator('footer .analytics-choices').click();
  await page.getByRole('button',{name:'Decline'}).click();
  await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  expect(await page.evaluate(() => sessionStorage.getItem('soltasite_search_attribution_v1'))).toBeNull();
  await page.goto('/actor-website-cost');
  await page.locator('h1').click();
  expect(events).toHaveLength(1);
});

test('a privacy signal overrides stored permission', async ({page}) => {
  const events = await observe(page);
  await page.addInitScript(() => {
    localStorage.setItem('soltasite_consent_v2','accepted');
    Object.defineProperty(navigator, 'globalPrivacyControl', {value:true});
  });
  await page.goto('/actor-website-design');
  await page.locator('footer .analytics-choices').click();
  await expect(page.getByText(/Global Privacy Control/)).toBeVisible();
  await page.goto('/');
  expect(events).toHaveLength(0);
});

test('depth is counted once and private routes do not send maps', async ({page}) => {
  const events = await observe(page);
  await page.goto('/actor-website-builder');
  await page.getByRole('button',{name:'Accept',exact:true}).click();
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  await page.evaluate(() => { for(let i=0;i<2;i++) window.dispatchEvent(new Event('pagehide')); });
  await expect.poll(() => events.filter(e => e.counts).length).toBe(1);
  expect(events.find(e => e.counts)?.counts).toMatchObject({reach25:1,reach50:1,reach75:1,reach90:1});
  for (const path of ['/privacy','/start','/insights','/examples/maya']) {
    await page.goto(path);
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  }
  expect(events.filter(e => e.counts)).toHaveLength(1);
});

test('internal tests are excluded from heatmaps', async ({page}) => {
  const events = await observe(page);
  await page.goto('/?utm_source=internal_qa');
  await page.getByRole('button',{name:'Accept',exact:true}).click();
  await page.locator('h1').click();
  await page.goto('/actor-website-cost');
  await expect.poll(() => events.length).toBe(2);
  expect(events.filter(e => e.counts)).toHaveLength(0);
});

test('viewer renders a private JSON export locally', async ({page}) => {
  const events = await observe(page);
  await page.goto('/insights');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByLabel('Report data').fill(JSON.stringify([{since:'2026-11-10',through:'2026-12-07',
    traffic:[], heatmaps:[{path:'/', device:'phone',metrics:{view:8,cell42:3,reach50:4,'to:/actor-website-design':2}}]}]));
  await page.getByRole('button',{name:'View report'}).click();
  await expect(page.getByText(/3 pointer clicks/)).toBeVisible();
  await expect(page.getByText('/actor-website-design',{exact:true})).toBeVisible();
  expect(events).toEqual([]);
});

test('marketing pages and privacy choices fit narrow screens', async ({page}) => {
  await page.setViewportSize({width:360,height:740});
  for (const path of ['/','/actor-website-design','/best-website-builder-for-actors','/privacy','/insights']) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth),path).toBeLessThanOrEqual(360);
    if (path !== '/insights') {
      await expect(page.getByRole('button',{name:'Accept',exact:true})).toBeInViewport();
      await expect(page.getByRole('button',{name:'Decline',exact:true})).toBeInViewport();
    }
  }
});

test('received inquiries match locally once per session, separately from payment', async ({ page }) => {
  const events = await observe(page);
  const refs = ['1e25162e-114d-4fef-ac66-17984dbe87c8','c54f534b-99da-4e12-b2b5-e482ab373896'];
  const { createHash } = await import('node:crypto');
  const hashes = refs.map(r => createHash('sha256').update(r).digest('hex'));
  await page.goto('/insights');
  await page.getByLabel('Report data').fill(JSON.stringify([{since:'2026-11-10',through:'2026-12-07',heatmaps:[],
    traffic:[{path:'/actor-website-cost',source:'google',visits:5,service_visits:3,drafts:2,purchases:0,
      inquiry_groups:[hashes],checkout_visits:2,submissions:1,stripe_sessions:1}]}]));
  await page.getByRole('button',{name:'View report'}).click();
  const cells = page.locator('tbody td');
  await expect(cells.nth(5)).toHaveText('—');
  await page.getByText('Match received inquiries to email clicks').click();
  await page.getByLabel('Received inquiry references').fill([...refs, refs[0]].join('\n'));
  await page.getByRole('button',{name:'Match references'}).click();
  await expect(page.getByRole('status')).toContainText('2 of 2');
  await expect(cells).toHaveText(['/actor-website-cost','google','5','3','2','1','2','1','1','0']);
  await page.getByRole('button',{name:'Clear report'}).click();
  await expect(page.getByLabel('Report data')).toHaveValue('');
  expect(events).toEqual([]);
});

test('both hero links stay above the analytics choices on first visit', async ({page}) => {
  await page.goto('/');
  const banner = page.getByRole('dialog', {name: 'Cookie and analytics choices'});
  await expect(banner).toBeVisible();
  for (const [width, height] of [[320,568], [360,640], [360,760], [375,667], [390,844], [1024,768], [1280,720]]) {
    await page.setViewportSize({width, height});
    await page.evaluate(() => document.fonts.ready);
    const links = page.locator('.hero .ctas a');
    await expect(links).toHaveCount(2);
    const top = (await banner.boundingBox())!.y;
    for (const link of await links.all()) {
      const box = (await link.boundingBox())!;
      expect(box.y + box.height, `${width} x ${height}`).toBeLessThan(top);
    }
  }
});

test('checkout fits small screens with the verification widget', async ({page}) => {
  test.skip(process.env.SOLTASITE_COMMERCE_ENABLED !== 'true', 'Requires a checkout-enabled local build');
  await page.route('https://challenges.cloudflare.com/**', route => route.fulfill({
    contentType: 'application/javascript',
    body: `window.turnstile = {
      render(host, options) {
        const widget = document.createElement('div');
        widget.style.width = options.size === 'compact' ? '150px' : '300px';
        host.append(widget);
        return 'test';
      },
      remove() {}
    }`,
  }));
  await page.goto('/actor-website-design');
  await expect(page.getByText(/Pay \$499, then send your materials/, {exact: false})).toBeVisible();
  await page.getByRole('button', {name:'Decline'}).click();
  await page.locator('main a[href="/start"]').last().click();
  await expect(page.locator('[aria-label="Security verification"] > div')).toBeAttached();
  for (const width of [320,360,375,390,412,430]) {
    await page.setViewportSize({width, height:740});
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const button = page.locator('form button[type="submit"]');
    await button.scrollIntoViewIfNeeded();
    await expect(button).toBeInViewport({ratio:1});
    expect(await button.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
});
