# Adding new work

Everything you will add regularly lives in two files in `content/`.
You never need to touch the code in `assets/js/`.

---

## Add a new artwork (about 2 minutes)

1. **Photograph it** straight-on in good light.
2. **Save two images** (use [squoosh.app](https://squoosh.app) to convert to WebP):
   - `assets/images/art/<name>.webp`: about 1400 px on the long side
   - `assets/images/art/thumbs/<name>.webp`: a square crop, about 520 × 520 (this goes on the dice)
   Use lowercase and hyphens for `<name>`, e.g. `sunset-lake`.
3. **Open `content/art.js`** and add one line inside the list:
   ```js
   { id: "sunset-lake", title: "Sunset at the lake", medium: "Watercolour" },
   ```
Done. It appears on the dice and on the collection wall, and the "discovered" counter updates itself.
The order in the file is the order on the wall.

---

## Add a new project

### 1. The card on the home page
1. Put 1–2 phone screenshots in `assets/images/projects/<project>/`.
2. Open `content/projects.js`, copy an existing `{ ... }` block and edit it:
   ```js
   {
     "id": "work-newproject",          // must match the case study's data-view
     "colour": "hm",                   // fs blue · au coral · sv mint · hm teal
     "number": "05",
     "label": "Self-initiated",
     "title": "Project name: the one-line idea",
     "summary": "Two sentences about the problem.",
     "meta": [["Role","Solo, end to end"],["Domain","…"],["Platform","Mobile"]],
     "thumbnails": ["assets/images/projects/newproject/a.webp","assets/images/projects/newproject/b.webp"]
   }
   ```

### 2. The case study page
1. Open `templates/case-study.html`, copy the part between the dashed lines.
2. Paste it into `index.html` just before the `ABOUT` comment.
3. Replace every `work-NEW` with your project's `id` and write the text.
   Each `<section class="cs-sec" data-toc="…">` becomes an item in the "On this page" menu automatically.
4. Optional: give the page its own colour by adding to `assets/css/tokens.css`:
   ```css
   [data-view="work-newproject"] { --pc:#HEX; --pc-on:#FFF; --pc-wash:#LIGHTHEX; --pc-ink:#DARKHEX; }
   ```

---

## Change colours or fonts
All colours live in `assets/css/tokens.css`. Change a value once and it updates everywhere.
Fonts are loaded in the `<head>` of `index.html` (Google Fonts) and named in `tokens.css`.

## Image tips
- Phone mockups: 375 × 812 screen, exported at 2× (750 × 1624).
- Always use `.webp`, and keep files under ~300 KB.
- Write a short `alt` text describing each image for screen readers.
