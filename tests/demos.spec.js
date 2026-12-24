import { test, expect } from '@playwright/test';

test('home: upload-form demo changes with the product and cycles while visible', async ({ page }) => {
  await page.goto('/');
  await page.locator('#demo').scrollIntoViewIfNeeded();
  const note = page.locator('#demoNote');
  const first = await note.innerText();
  await expect(note).not.toHaveText(first, { timeout: 8000 }); // auto-cycle
  await page.locator('#productChips .chip', { hasText: 'Other' }).click();
  await expect(note).toHaveText(/Free-text type/);
  const t = await note.innerText();
  await page.waitForTimeout(3000);
  await expect(note).toHaveText(t); // stops once touched
});

test('home: demo does not move on its own with reduced motion', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.locator('#demo').scrollIntoViewIfNeeded();
  const t = await page.locator('#demoNote').innerText();
  await page.waitForTimeout(3500);
  await expect(page.locator('#demoNote')).toHaveText(t);
  await ctx.close();
});

test('file share: analyst view and paging', async ({ page }) => {
  await page.goto('/work/file-share/');
  await expect(page.locator('#fsTable tbody tr')).toHaveCount(5);
  await expect(page.locator('#countLabel')).toHaveText(/Showing 1–15 of 20,000 requests/);
  await page.locator('#roleSeg button', { hasText: 'Analyst' }).click();
  await expect(page.locator('#fsTable tbody tr').first().getByRole('button', { name: 'Notify client' })).toBeVisible();
  await page.locator('#pgNext').click();
  await expect(page.locator('#countLabel')).toHaveText(/Showing 16–30/);
  await page.locator('#rtSeg button', { hasText: 'Reports' }).click();
  await expect(page.locator('#countLabel')).toHaveText(/of 8,000 reports/);
});

test('auction: timelines, zoom, countdown and composite bids', async ({ page }) => {
  await page.goto('/work/bandwidth-auction/');
  await expect(page.locator('#tlA .bid')).toHaveCount(9);
  await page.locator('.tl-tabs button[data-tl="finished"]').click();
  await expect(page.locator('#tlB .bid')).toHaveCount(9);
  const labels = await page.locator('#tlBx span').count();
  await page.locator('#zoom button').last().click();
  expect(await page.locator('#tlBx span').count()).not.toBe(labels);
  const clock = page.locator('#slot .clock');
  const c1 = await clock.innerText();
  await page.waitForTimeout(1500);
  expect(await page.locator('#slot').innerText()).not.toBe(c1);
  await page.fill('#cb-rep', '12');
  await page.locator('#cb-rep').dispatchEvent('change');
  await expect(page.locator('#cbWarn .warn')).toBeVisible();
  await expect(page.locator('#cbAdd')).toBeDisabled();
  await page.locator('#bidType button', { hasText: 'Linear' }).click();
  await expect(page.locator('#cbRows tr')).toHaveCount(1);
  await expect(page.locator('#cbBadge')).toHaveText('LINEAR');
});

test('svastha: elderly-first mode switch', async ({ page }) => {
  await page.goto('/work/svastha/');
  await page.locator('#modeSeg button', { hasText: 'Elderly-first' }).click();
  await expect(page.locator('#phone')).toHaveClass(/elder/);
});

test('about: dice rolls to a new artwork and the lightbox opens and closes', async ({ page }) => {
  await page.goto('/about/');
  await page.locator('#artbox').scrollIntoViewIfNeeded();
  await expect(page.locator('#artCount')).toHaveText(/1 of 11/);
  const title = await page.locator('#artNowTitle').innerText();
  await page.locator('#rollBtn').click();
  await expect(page.locator('#artNowTitle')).not.toHaveText(title, { timeout: 4000 });
  await expect(page.locator('#artCount')).toHaveText(/2 of 11/);
  await expect(page.locator('#artWall figure')).toHaveCount(11);
  await page.locator('#artWall button').first().click();
  await expect(page.locator('#lightbox')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#lightbox')).toBeHidden();
});

test('demos still work after moving between pages without a reload', async ({ page }) => {
  await page.goto('/work/bandwidth-auction/');
  await page.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page).toHaveURL(/\/about\/$/);
  await page.goBack();
  await expect(page.locator('#tlA .bid')).toHaveCount(9);
  await page.goto('/about/');
  await page.locator('.brand').click();
  await page.locator('#demo').scrollIntoViewIfNeeded();
  await page.locator('#productChips .chip', { hasText: 'Other' }).click();
  await expect(page.locator('#demoNote')).toHaveText(/Free-text type/);
});
