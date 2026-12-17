import { test, expect } from '@playwright/test';

// Safari on iPhone zooms the whole page into any text box or menu under 16px.
// On touch screens every field must be at least 16px.
test.describe('iPhone: no zoom when tapping a field', () => {
  test.skip(({ isMobile }) => !isMobile, 'touch screens only');
  for (const path of ['/', '/work/file-share/', '/work/bandwidth-auction/', '/chitthi/']) {
    test(`fields are 16px or larger on ${path}`, async ({ page }) => {
      await page.goto(path);
      const small = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            'input:not([type=radio]):not([type=checkbox]):not([type=hidden]):not([type=range]), select, textarea'
          )
        ]
          .filter(e => e.getAttribute('tabindex') !== '-1' && e.getBoundingClientRect().width > 2) // skip the invisible anti-spam field
          .filter(e => parseFloat(getComputedStyle(e).fontSize) < 16)
          .map(e => e.id || e.name)
      );
      expect(small).toEqual([]);
    });
  }
  test('Chitthi fits the screen exactly', async ({ page }) => {
    await page.goto('/chitthi/');
    const { sh, vh, sw, vw } = await page.evaluate(() => ({
      sh: document.documentElement.scrollHeight,
      vh: innerHeight,
      sw: document.documentElement.scrollWidth,
      vw: innerWidth
    }));
    expect(sw).toBeLessThanOrEqual(vw);
    expect(sh).toBeLessThanOrEqual(vh);
  });
});
