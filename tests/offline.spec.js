import { test, expect } from '@playwright/test';

test('works offline after the first visit', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload(); // now controlled by the service worker
  await context.setOffline(true);
  await page.goto('/work/svastha/');
  await expect(page.locator('h1').first()).toBeVisible();
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText(/product designer/i);
  await context.setOffline(false);
});
