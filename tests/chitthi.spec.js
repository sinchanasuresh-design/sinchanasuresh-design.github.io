import { test, expect } from '@playwright/test';

// Chitthi lives in public/chitthi/. Its styles and scripts must load from there,
// or the page falls back to a bare form that sends letters with no reply address.
test('Chitthi loads its styles and scripts', async ({ page }) => {
  const missing = [];
  page.on('response', r => {
    if (r.url().includes('/chitthi/') && r.status() >= 400) missing.push(r.url());
  });
  await page.goto('/chitthi/');
  await expect(page.locator('html')).toHaveClass(/js/);
  await page.waitForFunction(() => !!window.CHITTHI_CONFIG);
  expect(missing).toEqual([]);
});

test('Chitthi will not send a letter without an email or phone', async ({ page }) => {
  let sent = 0;
  await page.route(/script\.google\.com|formsubmit\.co/, route => {
    sent++;
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":"true"}' });
  });
  await page.goto('/chitthi/');
  await page.waitForFunction(() => !!window.CHITTHI_CONFIG);
  await page.locator('#msg').evaluate(el => {
    el.value = 'Coffee tonight';
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.locator('#letter button.send').evaluate(b => b.click());
  await page.waitForTimeout(800);
  expect(sent).toBe(0);
  await expect(page.locator('#addr')).toHaveClass(/nudge/);
});

test('Chitthi sends once the From line has an email', async ({ page }) => {
  let body = '';
  await page.route(/script\.google\.com|formsubmit\.co/, route => {
    body = route.request().postData() || '';
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":"true"}' });
  });
  await page.goto('/chitthi/');
  await page.waitForFunction(() => !!window.CHITTHI_CONFIG);
  await expect(page.locator('label[for="from"]')).toHaveText('From:');
  await page.locator('#msg').evaluate(el => {
    el.value = 'Loved the File Share case study, can we talk?';
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.locator('#from').evaluate(el => {
    el.value = 'friend@example.com';
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await expect(page.locator('#addr')).toHaveClass(/ok/);
  await page.locator('#letter button.send').evaluate(b => b.click());
  await expect.poll(() => body, { timeout: 15000 }).toContain('friend@example.com');
});
