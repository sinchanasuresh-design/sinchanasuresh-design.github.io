# Sinchana S — Portfolio

Personal portfolio of Sinchana S, product designer in Bengaluru.
Plain HTML, CSS and JavaScript: **no build step, no framework, no dependencies.**

## Preview locally

```bash
cd sinchana-portfolio
python3 -m http.server 8000
# open http://localhost:8000
```
(Or open `index.html` directly in a browser.)

## Publish on GitHub Pages

1. Create a new repository on GitHub and upload everything in this folder (or `git push`).
2. In the repository: **Settings → Pages → Source: Deploy from a branch → `main` / root**.
3. Your site appears at `https://<your-username>.github.io/<repo-name>/` in a minute or two.

## Folder structure

```
sinchana-portfolio/
├── index.html                  ← all page text: home, 4 case studies, about
├── content/                    ← EDIT THESE to add work (no code needed)
│   ├── projects.js             ← project cards on the home page
│   └── art.js                  ← sketchbook: dice + collection wall
├── assets/
│   ├── css/
│   │   ├── tokens.css          ← colours, fonts, radius (change the look here)
│   │   └── styles.css          ← layout and components
│   ├── js/
│   │   ├── render.js           ← builds cards, dice and gallery from content/
│   │   └── main.js             ← navigation, theme, demos, animations
│   └── images/
│       ├── brand/              ← "S" watermark
│       ├── profile/            ← your photos
│       ├── art/  (+ thumbs/)   ← artworks
│       └── projects/<name>/    ← screenshots per project
├── templates/
│   └── case-study.html         ← copy this to start a new case study
└── docs/
    └── ADDING-CONTENT.md       ← step-by-step guides
```

## Common changes

| I want to… | Edit |
|---|---|
| Add a painting or sketch | `content/art.js` + images in `assets/images/art/` |
| Add a project card | `content/projects.js` |
| Add a full case study | copy `templates/case-study.html` into `index.html` |
| Change colours or fonts | `assets/css/tokens.css` |
| Change text on any page | `index.html` (search for the sentence) |
| Swap a photo | replace the file in `assets/images/profile/` (keep the name) |

See **[docs/ADDING-CONTENT.md](docs/ADDING-CONTENT.md)** for step-by-step instructions.

## Screen sizes

Tested at 320, 360, 375, 414, 600, 768, 834, 1024, 1180, 1280, 1440, 1920 and 2560 px wide,
in light and dark mode. Breakpoints used in `styles.css`: 420, 480, 560, 640, 760, 860, 960, 1800, 2400 px.

## Notes

- Client work is shown as NDA-safe rebuilds with invented names and data.
- Phone mockups are 375×812 screens (750×1624 @2×) with the device frame built into the image.
- Use `.webp` for images to keep the site fast.
