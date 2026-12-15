import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PAGES } from './helpers.js';

for (const p of PAGES) {
  test(`${p.path} loads cleanly, with SEO tags and no accessibility problems`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.goto(p.path);
    await expect(page.locator('h1').first()).toHaveText(p.h1);
    await expect(page.locator('.view.active')).toHaveCount(1);
    expect(await page.title()).toContain('Sinchana S');
    expect((await page.getAttribute('meta[name="description"]', 'content')).length).toBeGreaterThan(50);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${p.path}$`));
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\.jpg$/);
    await page.waitForTimeout(1500); // let entrance animations finish
    const axe = await new AxeBuilder({ page }).include('main').analyze();
    const bad = axe.violations.filter(v => ['serious', 'critical'].includes(v.impact));
    expect(bad.map(v => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('site never shows a phone number, client names or résumé numbers that are not published', async ({ page }) => {
  for (const p of PAGES) {
    await page.goto(p.path);
    const text = await page.locator('body').innerText();
    expect(text, p.path).not.toMatch(/\+91|90352|82036/);
    expect(text, p.path).not.toMatch(/G2 ?Risk|G2RS|Artigem|Streamline/i);
  }
});

test('unknown address shows the 404 page', async ({ page }) => {
  const res = await page.goto('/nothing-here/');
  expect(res.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText(/doesn't exist/);
});

test('sitemap, robots and app manifest are valid', async ({ request }) => {
  const sm = await (await request.get('/sitemap.xml')).text();
  for (const p of PAGES) expect(sm).toContain(`https://sinchanasuresh-design.github.io${p.path}`);
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:');
  const m = await (await request.get('/manifest.webmanifest')).json();
  expect(m.icons.length).toBe(3);
  for (const i of m.icons) expect((await request.get(i.src)).ok()).toBeTruthy();
});

test('offline support saves every page in the sitemap', async ({ request }) => {
  const sm = await (await request.get('/sitemap.xml')).text();
  const sw = await (await request.get('/sw.js')).text();
  for (const [, url] of sm.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(url).pathname;
    expect(sw, `add '${path}' to START in public/sw.js`).toContain(`'${path}'`);
  }
});
