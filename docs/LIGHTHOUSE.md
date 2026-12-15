# Lighthouse report

Mobile emulation (slow 4G, mid-range phone), Lighthouse 12.8, on the built site.
Targets from the brief: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100.

## Before (the live single-page site, home)

| Page | Perf | A11y | Best pr. | SEO | FCP   | LCP   | TBT      | CLS | Weight   |
| ---- | ---- | ---- | -------- | --- | ----- | ----- | -------- | --- | -------- |
| /    | 54   | 96   | 96       | 100 | 2.1 s | 5.3 s | 1,360 ms | 0   | 2069 KiB |

## After (this version)

| Page                     | Perf | A11y | Best pr. | SEO | FCP   | LCP   | TBT    | CLS | Weight  |
| ------------------------ | ---- | ---- | -------- | --- | ----- | ----- | ------ | --- | ------- |
| /                        | 98   | 100  | 100      | 100 | 1.4 s | 1.8 s | 120 ms | 0   | 101 KiB |
| /about/                  | 99   | 100  | 100      | 100 | 1.4 s | 1.5 s | 90 ms  | 0   | 731 KiB |
| /work/file-share/        | 99   | 100  | 100      | 100 | 1.4 s | 1.4 s | 90 ms  | 0   | 123 KiB |
| /work/bandwidth-auction/ | 100  | 100  | 100      | 100 | 1.4 s | 1.4 s | 30 ms  | 0   | 123 KiB |
| /work/svastha/           | 96   | 100  | 100      | 100 | 1.4 s | 2.6 s | 70 ms  | 0   | 520 KiB |
| /work/hobbyme/           | 100  | 100  | 100      | 100 | 1.4 s | 1.4 s | 50 ms  | 0   | 631 KiB |

## What changed

- **Real pages instead of one long page:** each page loads only its own text, images and demo code.
- **The sketchbook** loads artwork only when you scroll near it; the wall uses 640 px copies.
- **The "S" watermark** loads after the page is ready and no longer counts as the main image.
- **Fonts** load without blocking the first paint; every image reserves its space (no layout shift).
- **Timers** (demo cycle, countdowns) run only while their demo is on screen.
- **Accessibility:** contrast fixes, keyboard-operable timeline and tabs, 44 px tap areas on touch screens.
- **SEO:** titles, descriptions, canonical links, share image, sitemap, robots.txt, Person schema on every page.

Numbers vary a few points between runs. Re-run: `npx lighthouse <url> --form-factor=mobile --view`.
