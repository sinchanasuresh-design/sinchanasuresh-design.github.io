import { test, expect } from '@playwright/test';
import { PAGES } from './helpers.js';

/* Every page at phone, large-phone, tablet and laptop widths:
   no sideways scrolling, no stretched or squashed pictures, and the page keeps its side margins. */
const WIDTHS = [320, 375, 430, 615, 768, 1024, 1280];

for (const w of WIDTHS) {
  test(`layout holds at ${w}px wide`, async ({ browser }) => {
    test.setTimeout(90_000);
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const p of PAGES) {
      await page.goto(p.path);
      await page.evaluate(async () => {
        document.querySelectorAll('img[loading=lazy]').forEach(i => (i.loading = 'eager'));
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          scrollTo(0, y);
          await new Promise(r => setTimeout(r, 40));
        }
      });
      await page.waitForFunction(() => [...document.images].every(i => i.complete), null, { timeout: 15000 });
      const r = await page.evaluate(() => {
        const W = document.documentElement.clientWidth;
        const distorted = [...document.querySelectorAll('main img')]
          .filter(i => {
            const b = i.getBoundingClientRect();
            if (!b.width || !i.naturalWidth) return false;
            // screenshots of app screens must show the whole screen; other pictures may be cropped on purpose
            const mustFit =
              getComputedStyle(i).objectFit === 'fill' || i.closest('.real-fan, .showcase, .shots-row, .finding-shot, .pshot');
            return mustFit && Math.abs(i.offsetWidth / i.offsetHeight / (i.naturalWidth / i.naturalHeight) - 1) > 0.06; // size before any rotation
          })
          .map(i => i.src.split('/').pop());
        const noGutter = [...document.querySelectorAll('main .wrap')]
          .filter(e => parseFloat(getComputedStyle(e).paddingLeft) < 10)
          .map(e => e.className);
        return { scroll: document.documentElement.scrollWidth - W, distorted, noGutter };
      });
      expect(r.scroll, `${p.path} scrolls sideways`).toBeLessThanOrEqual(0);
      expect(r.distorted, `${p.path} stretched images`).toEqual([]);
      expect(r.noGutter, `${p.path} sections touching the screen edge`).toEqual([]);
    }
    await ctx.close();
  });
}
