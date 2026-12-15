// Makes the smaller copies the sketchbook needs for each artwork: npm run images
//   public/assets/images/art/<id>.webp          ← you add this (about 1400 px on the long side)
//   public/assets/images/art/md/<id>.webp       ← made here: 640 px, used on the wall (much lighter on phones)
//   public/assets/images/art/thumbs/<id>.webp   ← made here if missing: 520×520 square crop for the dice
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('public/assets/images/art');
const art = JSON.parse(fs.readFileSync('src/data/art.json', 'utf8'));
fs.mkdirSync(path.join(dir, 'md'), { recursive: true });
fs.mkdirSync(path.join(dir, 'thumbs'), { recursive: true });
let made = 0;
for (const { id } of art) {
  const src = path.join(dir, `${id}.webp`);
  if (!fs.existsSync(src)) {
    console.warn(`missing ${path.relative('.', src)}: add the picture or remove "${id}" from src/data/art.json`);
    continue;
  }
  const md = path.join(dir, 'md', `${id}.webp`),
    thumb = path.join(dir, 'thumbs', `${id}.webp`);
  if (!fs.existsSync(md) || fs.statSync(md).mtimeMs < fs.statSync(src).mtimeMs) {
    await sharp(src).resize(640, 640, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(md);
    made++;
  }
  if (!fs.existsSync(thumb)) {
    await sharp(src).resize(520, 520, { fit: 'cover' }).webp({ quality: 80 }).toFile(thumb);
    made++;
  }
}
console.log(`done: ${made} image(s) made for ${art.length} artworks`);
