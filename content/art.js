/* ============================================================
   ART — the "Off the clock" sketchbook on the About page.
   Every piece here can land on the dice and appears on the
   collection wall. Order here = order on the wall.

   To add a new piece:
   1. Save the photo as assets/images/art/<name>.webp (about 1400px on the
      long side) and a square crop as assets/images/art/thumbs/<name>.webp
      (about 520×520).
   2. Copy one { ... } block below and fill it in.
   That's it — the dice and the wall pick it up automatically.
   ============================================================ */
window.ART = [
  { id: "eagle",       title: "Eagle",                    medium: "Pencil on paper" },
  { id: "moon-flower", title: "Moon on a stem",           medium: "Ballpoint pen on ruled paper" },
  { id: "petals",      title: "Walking away",             medium: "Chalk and pastel on black paper" },
  { id: "wine-glass",  title: "Two in a glass",           medium: "Ink and marker" },
  { id: "warli",       title: "Village day, Warli style", medium: "Pencil on paper" },
  { id: "rainbow-sky", title: "Rainbow night",            medium: "Acrylic on paper" },
  { id: "rama",        title: "Rama",                     medium: "Pencil on paper" },
  { id: "gestures",    title: "People in motion",         medium: "Pencil gesture studies" },
  { id: "two-figures", title: "Two people, one question", medium: "Pencil on dotted paper" },
  { id: "dancing-bug", title: "Little dancer",            medium: "Pencil on paper" },
  { id: "notebook",    title: "Hanging on",               medium: "Ink and pencil" }
];
/* image paths are derived from id: assets/images/art/<id>.webp and assets/images/art/thumbs/<id>.webp
   (add  image: "...", thumb: "..."  to a block to use different files) */
