/* "Ask anything": finds the approved answer (src/data/voice-answers.json) whose keywords best match a question.
   It never writes new answers, so it can't invent anything. */
export interface Answer {
  keywords: string[];
  answer: string;
  page?: string;
}

const STOP = new Set(
  'a an the is are was were be she her hers he his i me my you your sinchana s what whats which who how do does did can could would will tell about on in of for to with and or any anything get got it its this that there have has had please know more some'.split(
    ' '
  )
);
const words = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .filter(w => w && !STOP.has(w));
const norm = (w: string) => w.replace(/(ies)$/, 'y').replace(/([^s])s$/, '$1');

/** index of the best answer, or -1 when nothing matches well enough */
export function matchAnswer(question: string, answers: readonly Answer[]): number {
  const qs = words(question).map(norm);
  let best = -1,
    bestScore = 0;
  answers.forEach((a, i) => {
    const ks = a.keywords.map(k => norm(k.toLowerCase()));
    let s = 0;
    for (const w of qs) {
      if (ks.includes(w)) s += w.length > 3 ? 2 : 1;
      else if (w.length > 4 && ks.some(k => k.length > 4 && (k.startsWith(w) || w.startsWith(k)))) s += 1;
    }
    if (s > bestScore) {
      bestScore = s;
      best = i;
    }
  });
  return bestScore >= 2 ? best : -1;
}
