# Sinchana S — Portfolio

Personal portfolio of Sinchana S, product designer in Bengaluru.
Live at **https://sinchanasuresh-design.github.io**

Built with [Astro](https://astro.build): each page is plain HTML at build time, with small
scripts only where something is interactive. It is free to host on GitHub Pages.

## How publishing works

Every time a change lands on the `main` branch, GitHub builds the site and publishes it
(see the **Actions** tab). Nothing to run on your computer.

**One-time setup:** repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Common changes

| I want to…                                         | Edit                                                                |
| -------------------------------------------------- | ------------------------------------------------------------------- |
| Add a painting or sketch                           | `src/content/art.js` + images in `public/assets/images/art/`        |
| Add or reorder a project card                      | `src/content/projects.js`                                           |
| Add a full case study                              | copy `src/pages/work/_template.astro` (instructions inside)         |
| Change what the voice guide says                   | `src/content/voice.js`                                              |
| Turn the voice guide off, or add a résumé download | `src/content/settings.js`                                           |
| Change colours or fonts                            | `src/styles/tokens.css`                                             |
| Change text on a page                              | the page in `src/pages/` (search for the sentence)                  |
| Swap a photo                                       | replace the file in `public/assets/images/profile/` (keep the name) |

Step-by-step guides: **[docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md)**.

## Folder structure

```
├── src/
│   ├── pages/                  ← one file per page (address = file path)
│   │   ├── index.astro         ← home            /
│   │   ├── about.astro         ← about           /about/
│   │   ├── 404.astro           ← "page not found"
│   │   └── work/               ← case studies    /work/<name>/
│   │       └── _template.astro ← copy to start a new one
│   ├── content/                ← EDIT THESE to add work (no code needed)
│   │   ├── projects.js  art.js  voice.js  settings.js
│   ├── layouts/Base.astro      ← shared frame: head, top bar, footer, SEO tags
│   ├── components/             ← project cards, footer
│   ├── scripts/                ← interactive parts (one file per page + site.js + voice.js)
│   └── styles/                 ← tokens.css (look), styles.css (layout), voice.css
├── public/                     ← copied as-is: images, icons, robots.txt, sw.js (offline)
├── tests/                      ← automated checks (npm test)
└── .github/workflows/          ← publish + test on GitHub
```

## Working on your computer (optional)

Needs [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev        # live preview at http://localhost:4321
npm run build      # makes the final site in dist/
npm test           # runs the automated checks
```

## What's built in

- **Speed:** pages are static HTML; images load lazily; the watermark and artwork load when needed.
- **Search and sharing:** a title, description and preview image on every page, plus a sitemap and robots.txt.
- **Works offline:** after one visit the site opens without internet, and it can be installed as an app.
- **Accessibility:** keyboard-friendly, honours reduced motion, checked with axe on every page.
- **Voice guide:** uses the visitor's own browser voice (free, no keys, no audio files). Labelled as a computer voice.
- **Old links** like `/#work-auction` still open the right page.

Client work is shown as NDA-safe rebuilds with invented names and data.
