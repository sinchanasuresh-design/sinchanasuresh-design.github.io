import { test, expect } from '@playwright/test';

test('hero button, cards, "All work" and "Next case study" all lead to the right pages', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /See my work/ }).click();
  await expect(page).toHaveURL(/\/work\/file-share\/$/);
  await expect(page.locator('h1')).toHaveText(/Three upload flows/);
  await page.locator('.next').click();
  await expect(page).toHaveURL(/\/work\/bandwidth-auction\/$/);
  await page.locator('.next').click();
  await expect(page).toHaveURL(/\/work\/svastha\/$/);
  await page.locator('.next').click();
  await expect(page).toHaveURL(/\/work\/hobbyme\/$/);
  await page.locator('.next').click();
  await expect(page).toHaveURL(/\/about\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/work\/hobbyme\/$/);
  await page.getByRole('button', { name: /All work/ }).click();
  await expect(page).toHaveURL(/\/$/);
  const cards = page.locator('#workList a.pcard');
  await expect(cards).toHaveCount(4);
  expect(await cards.evaluateAll(as => as.map(a => a.getAttribute('href')))).toEqual([
    '/work/file-share/',
    '/work/bandwidth-auction/',
    '/work/svastha/',
    '/work/hobbyme/'
  ]);
});

test('old links like /#work-auction still work', async ({ page }) => {
  await page.goto('/#work-auction');
  await expect(page).toHaveURL(/\/work\/bandwidth-auction\/$/);
  await page.goto('/#about');
  await expect(page).toHaveURL(/\/about\/$/);
});

test('dark theme is remembered across pages', async ({ page }) => {
  await page.goto('/');
  const before = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.locator('#themeBtn').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).not.toBe(before);
  await page.waitForTimeout(800);
  const after = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page).toHaveURL(/\/about\/$/);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(after);
  await page.reload();
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(after);
});

test('nav marks the current section', async ({ page }) => {
  await page.goto('/about/');
  await expect(page.locator('[data-navkey="about"]')).toHaveAttribute('aria-current', 'page');
  await page.goto('/work/svastha/');
  await expect(page.locator('[data-navkey="home"]')).toHaveAttribute('aria-current', 'page');
});

test('Contact scrolls to the contact details, and clicking the email copies it', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/work/svastha/');
  const contact = page.locator('[href="#contact"]');
  test.skip(!(await contact.isVisible()), 'Contact is in the top bar on wider screens only');
  await contact.click();
  await expect(page.locator('#contact')).toBeInViewport();
  await page.evaluate(() => document.querySelector('a[href^="mailto:"]')?.addEventListener('click', e => e.preventDefault())); // don't open a mail app in the test
  await page.locator('#contact a[href^="mailto:"]').click();
  await expect(page.locator('#copyToast')).toHaveText(/Email copied: sinchanasuresh417@gmail.com/);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('sinchanasuresh417@gmail.com');
});
