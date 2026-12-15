# Manual test checklist

The automated tests (`npm test`) cover links, every demo, the voice guide's logic, accessibility scans, offline mode
and layout at 7 widths in Chromium. These are the things only real devices can confirm. Tick each after a big change.

## Devices and widths

|                                        | Chrome (desktop) | Safari (iPhone) | Chrome (Android) | Firefox (desktop) |
| -------------------------------------- | ---------------- | --------------- | ---------------- | ----------------- |
| 320 px (small phone, or narrow window) | ☐                | ☐               | ☐                | ☐                 |
| 768 px (tablet, portrait)              | ☐                | ☐ (iPad)        | ☐                | ☐                 |
| 1280 px (laptop)                       | ☐                | —               | —                | ☐                 |
| 1920 px (desktop)                      | ☐                | —               | —                | ☐                 |
| Phone turned sideways                  | —                | ☐               | ☐                | —                 |

At each: nothing scrolls sideways, nothing overlaps, text is readable, phone mockups aren't stretched.

## Every page

- ☐ Home: hero, polaroid, "that's me!", marquee moves, upload demo changes with each product, 4 cards open their case study
- ☐ File Share: Requests/Reports and Client/Analyst switch the table; page box, ‹ › and rows-per-page work
- ☐ Auction: the 3 timeline tabs; zoom 8/4/2/1h; tap a bar → details appear; bid builder warns past 19:00; countdown reaches "Closed"
- ☐ Svastha: Standard / Elderly-first switch; galleries swipe
- ☐ HobbyMe: galleries swipe
- ☐ About: dice rolls and always lands flat; "The whole collection" opens the big view; ← → and Esc work
- ☐ Footer: email opens mail; LinkedIn and Behance open; "Résumé · On request"
- ☐ Old link `…github.io/#work-auction` opens the auction page
- ☐ Dark theme button; reload keeps the theme
- ☐ Keyboard only (Tab, Enter, arrows, Esc): everything reachable, focus ring visible

## iPhone (Safari)

- ☐ Top bar doesn't jump when Safari's toolbar hides/shows while scrolling
- ☐ "Hear it from me" button clears the home bar (bottom safe area)
- ☐ Share → Add to Home Screen: opens full-screen with the blue icon
- ☐ Airplane mode after one visit: pages still open

## Voice guide: all three paths

- ☐ **AI voice:** tap "Hear a short audio tour". The natural voice plays (also on iPhone, first tap), captions follow,
  pages change with chapters, the tour ends on About with "Thanks for listening"
- ☐ Pause / resume / restart, speed 0.75×–1.5×, chapter buttons, transcript
- ☐ **Device voice:** in the panel choose Voice → "Your device's voice" (or go offline before the first play). It reads with
  the phone's voice and says so
- ☐ **Captions only:** tap 🔊 to mute. Captions continue without sound; reload, still muted
- ☐ Ask anything: the 4 suggestions answer; "what's her salary?" → "not something I've covered…" with email/LinkedIn
- ☐ Mic button (Chrome/Edge/Safari): speak a question → it's answered
- ☐ Nothing plays by itself on any page; with "Reduce motion" on, the panel doesn't animate
