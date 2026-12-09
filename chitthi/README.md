# Chitthi

A letter box for Sinchana's portfolio. A visitor gets a letter out of the red Chitthi box, writes to Sinchana, presses **Enter** (or **Tear & Send**), and a pigeon carries the rolled-up letter away. The letter is emailed to Sinchana through FormSubmit.

Live (once uploaded): `https://sinchanasuresh-design.github.io/chitthi/`

---

## What's in this folder

```
chitthi/
├── index.html            The page: small booth, the letter prints small then grows big to write on
├── css/
│   └── chitthi.css       All styles (colours, fonts, booth, letter, pigeon, notes)
├── js/
│   ├── config.js         Settings: the email address letters go to
│   ├── dove.js           The pigeon: drawing, wingbeats, landing, blinking
│   └── app.js            Scene, sound, printing, the big letter, sending, flight
├── assets/
│   ├── courtyard.jpg               The background (compressed, used by the page)
│   ├── courtyard-original.png      Full-quality original of the background
│   └── letter-rolling-preview.gif  Short preview of the roll and flight
└── single-file/
    └── index.html        The same page as ONE file (everything built in)
```

The main files and the `single-file` copy do the same thing. Use the main files when you want to keep editing. Use `single-file` when you just want one file to drop in somewhere.

---

## Put it live (GitHub Pages)

1. Open your repo `sinchanasuresh-design/sinchanasuresh-design.github.io` on github.com.
2. **Add file → Upload files**, then drag in the **whole `chitthi` folder** (the folder itself, so GitHub keeps `css/`, `js/` and `assets/` inside it). Leave out `single-file/` if you like.
3. **Commit changes**. Wait 1–3 minutes (the Actions tab shows a green tick when it's live).
4. Open `https://sinchanasuresh-design.github.io/chitthi/`.

## Turn on email delivery (one time)

Letters are sent with **FormSubmit** (free, no account needed).

1. On the live page, send yourself a test letter that includes an email address.
2. FormSubmit emails **sinchanasuresh417@gmail.com** an activation link. Check spam too. Click it.
3. Send another test letter. It arrives in Gmail with the visitor's message. Because the visitor's email is picked up from their letter, you can just hit **Reply**.

Optional: after activation FormSubmit gives you a random alias (like `a1b2c3...`). Put it in `js/config.js` instead of your email so your address isn't visible in the page source.

> Letters can't be sent from a local file or from a chat preview. Sending only works on the live site.

---

## Common updates

| I want to change… | Where |
|---|---|
| The email letters go to | `js/config.js` (`email`). The `action="..."` on the `<form>` in the HTML is only a no-JavaScript fallback; update it too if you change the email. |
| What the pigeon says | `js/app.js`: search for `say(`. Lines include "Coo! Got something to tell Sinchana?", "Write from the heart…", "Hold tight, I've got it!" |
| What the pigeon says when something's missing | Same files, search for `nope(` |
| The "Delivered with love!" / "Oops…" notes | Same files, search for `showNote(` |
| Letter wording (A LETTER TO, Dear Sinchana, placeholder, Postage…) | `index.html`, inside `<form id="letter">` |
| The SS stamp | The `<svg class="s-seal">` in the HTML. The ring text is the `textPath` line. |
| Booth text (CHITTHI, NO SPAM…) | The HTML: `.brand` and `.emboss` |
| Colours, fonts, booth size | `css/chitthi.css`, the `:root` block at the top (`--pink` is the print ink, `--bw` the booth width) |
| Size of the small booth and the big letter | The `VARIANT B` block at the end of `css/chitthi.css` (`--bw`, `--L`, `--H`), and `bigRect()` in `js/app.js` |
| The courtyard background | Replace `assets/courtyard.jpg`. If the new picture has a different size or the floor is at a different height, update `fitWall()` in the app JS: `1672 / 941` is the picture's width/height and `790` is the y-position of the floor line. |
| The pigeon's look | `js/dove.js`: body shape is `BODY`, colours are in the gradients at the top, wings are drawn by `drawWing()` |
| The pigeon's motion | `js/dove.js` `target()` (wingbeat and glide rhythm), and `flyPath()` / `flyOverVillage()` in the app JS (routes) |
| Sounds | The app JS, the `Sound` section: `print`, `beep`, `tear`, `rustle`, flutter. All made in the browser, no audio files. |
| Enter-to-send | The app JS, search for `'Enter'`. Shift + Enter adds a new line; on phones Enter is always a new line. |

## How it works (short)

1. **Arrive:** the pigeon flies in on a smooth curve and lands on the booth's top-left corner.
2. **Get a letter:** the printer sound plays and a small letter feeds out of the slot, header first. It lifts out and grows into a big letter in the middle of the screen, the courtyard dims, and the pigeon hops onto its top corner.
3. **Write:** the visitor writes in the letter. An email or phone number is required (the "Reply to" stamp turns ✓); empty or contact-less letters get a nudge from the pigeon.
4. **Send:** Enter or Tear & Send → tear sound → the letter rolls up from the bottom into a scroll, the thread is tied, and the pigeon grabs it and flies off. Meanwhile the message is posted to FormSubmit.
5. **Done:** "Delivered with love!" (or a friendly error with a "Send by email" fallback). "Write another" starts again.

## Test locally

Double-click `index.html` to see everything except sending. For a closer match to the live site, run a tiny local server in this folder:

```
python3 -m http.server 8000
```

then open `http://localhost:8000/`.

## Credits

Courtyard illustration generated by Sinchana. Pigeon, booth, letter and motion built in HTML, CSS and SVG. Fonts from Google Fonts (Courier Prime, Caveat, Playfair Display, Bricolage Grotesque, Geist, JetBrains Mono).
