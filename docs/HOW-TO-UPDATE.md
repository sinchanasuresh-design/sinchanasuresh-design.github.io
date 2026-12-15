# How to update later

You can make every change below in the GitHub website: open the file, click the ✏️ pencil, edit,
then **Commit changes**. To add pictures: open the folder, **Add file → Upload files**.
The site republishes itself in about a minute (watch the **Actions** tab).
Only the voice recordings need your computer (step "Edit the voice script").

## Add a case study

1. Copy `src/content/work/_template.md` to `src/content/work/<name>.md` (e.g. `new-app.md` → `/work/new-app/`).
2. Fill in the details at the top (the card on the home page, the title and description for Google).
   If something is missing, the build stops and names the file and field.
3. Write the page below the details, following the steps written at the top of the template.
   Keep the HTML free of empty lines.
4. Put screenshots in `public/assets/images/projects/<name>/`.
5. Add the address to `START` in `public/sw.js` so it works offline (a test reminds you).

The card, the page, the sitemap and `/knowledge.json` all update by themselves.

## Edit text

| Where the text is           | File                                                                                           |
| --------------------------- | ---------------------------------------------------------------------------------------------- |
| A case study                | `src/content/work/<name>.md`                                                                   |
| Home page                   | `src/pages/index.astro`; lists (domains, "Also worked on", marquee) in `src/data/home.json`    |
| About page                  | `src/pages/about.astro`; experience, education, certifications, tools in `src/data/about.json` |
| Footer, contact links, name | `src/data/site.json`                                                                           |

Search the file for the sentence you want to change.

## Change colours or fonts

`src/styles/tokens.css`. The top block is the light theme, the block below is dark. Each case study's colour is a
`[data-view="work-…"]` line with `--pc` (main), `--pc-on` (text on it), `--pc-wash` (light tint), `--pc-ink` (text colour).

## Add a sketchbook image

1. Save the photo as `.webp`, about 1400 px on the long side: `public/assets/images/art/<name>.webp`.
2. Add a line to `src/data/art.json`: `{ "id": "<name>", "title": "Sunflower", "medium": "Watercolour on paper" }`
3. On your computer run `npm run images` to make the lighter phone copy and the square dice picture
   (or upload a 520×520 square yourself to `public/assets/images/art/thumbs/<name>.webp`; the wall then uses the full picture).

## Add a résumé download

Upload the PDF to `public/assets/files/`, then in `src/config.ts` set
`RESUME_URL: '/assets/files/Sinchana_S_Resume.pdf'`. Leave it `''` to keep "On request".
Everything in `public/` is public, including a phone number inside the PDF.

## Edit the voice script and regenerate audio

1. Edit `src/data/voice-script.json` (tour: short sentences, one chapter per page) or
   `src/data/voice-answers.json` (each answer has `keywords` people might type, and the `answer`).
   Only use facts already on the site.
2. On your computer, once: install Python 3.10+, then `npm run setup:audio`.
3. `npm run build:audio` re-records only the lines that changed (first run downloads the ~92 MB voice model).
4. Commit `public/audio/` and `src/data/voice-audio.json`.

Until you re-record, an edited line is read by the visitor's device voice instead, so nothing breaks.
`npm run test:unit` tells you if any line is missing its recording or if the tour is outside 60–90 seconds.

## Swap the voice

Kokoro's voices include `af_heart` (current), `af_bella`, `bf_emma`, `bf_isabella`, `am_michael`. To switch:

```bash
VOICE=bf_emma npm run build:audio -- --all
```

Commit as above. The engine is Kokoro-82M (Apache-2.0): free, and it runs on your own computer.

## Turn things on or off

`src/config.ts`: `ENABLE_AI_VOICE` (voice guide), `ENABLE_ANALYTICS` + `GOATCOUNTER_CODE` (free, cookie-free visit
counts from goatcounter.com).
