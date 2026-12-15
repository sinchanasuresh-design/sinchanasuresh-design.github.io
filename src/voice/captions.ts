/* Captions: shows the sentence being spoken and highlights the words already said. */
import { esc } from '../lib/dom';

/** the character position reached after `fraction` of a line's audio, weighting each word by its length */
export function charAtFraction(text: string, fraction: number): number {
  const f = Math.min(1, Math.max(0, fraction));
  const words = [...text.matchAll(/\S+/g)];
  if (!words.length) return 0;
  const total = words.reduce((a, w) => a + w[0].length + 1, 0);
  let acc = 0;
  for (const w of words) {
    acc += w[0].length + 1;
    if (acc / total >= f) return (w.index ?? 0) + w[0].length;
  }
  return text.length;
}

/** caption HTML: spoken part highlighted, up to the end of the word at `charIndex` */
export function captionHtml(text: string, charIndex: number | null): string {
  if (charIndex == null) return esc(text);
  let end = text.indexOf(' ', charIndex);
  if (end < 0) end = text.length;
  return `<span class="vg-said">${esc(text.slice(0, end))}</span>${esc(text.slice(end))}`;
}
