import { expect, test } from '@playwright/test';

for (const consent of ['Accept', 'Decline']) {
  test(`project inquiries with ${consent} analytics`, async ({ page }) => {
    const events: Record<string, string>[] = [];
    await page.route('**/api/search-events', route => {
      events.push(route.request().postDataJSON());
      return route.fulfill({ status: 202, json: { ok: true } });
    });
    await page.goto('/actor-website-cost?utm_source=google');
    await page.getByRole('button', { name: consent, exact: true }).click();
    await page.locator('main a[href="/actor-website-design"]').first().click();
    await expect(page).toHaveURL(/actor-website-design$/);
    const link = page.locator('main a[data-project-inquiry]').first();
    // Capture the email draft that would open without launching an email app.
    await link.evaluate(el => el.addEventListener('click', event => {
      event.preventDefault();
      el.setAttribute('data-test-draft', el.getAttribute('href')!);
    }));
    await link.click();
    const draft = new URL((await link.getAttribute('data-test-draft'))!);
    const subject = draft.searchParams.get('subject')!;
    if (consent === 'Accept') {
      const reference = subject.match(/\[ref ([a-f0-9-]{36})\]/)?.[1];
      expect(reference).toBeTruthy();
      await expect.poll(() => events.filter(row => row.eventName === 'inquiry_click')).toEqual([
        expect.objectContaining({
          dedupeKey: 'inquiry_click:' + reference,
          landingPath: '/actor-website-cost',
          path: '/actor-website-design',
          sourceGroup: 'google',
        }),
      ]);
    } else {
      expect(subject).toBe('Inquiry about a $499 actor website');
      expect(events).toHaveLength(0);
    }
  });
}
