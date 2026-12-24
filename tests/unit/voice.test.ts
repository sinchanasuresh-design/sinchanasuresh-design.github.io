import { describe, expect, it } from 'vitest';
import { matchAnswer } from '../../src/voice/askPanel';
import { captionHtml, charAtFraction } from '../../src/voice/captions';
import ANSWERS from '../../src/data/voice-answers.json';
import SCRIPT from '../../src/data/voice-script.json';
import AUDIO from '../../src/data/voice-audio.json';

const answerFor = (q: string) => {
  const i = matchAnswer(q, ANSWERS);
  return i < 0 ? null : ANSWERS[i]!.answer;
};

describe('Ask anything', () => {
  it('answers the suggested questions', () => {
    expect(answerFor('What does she design?')).toMatch(/forms, tables, uploads/);
    expect(answerFor('Tell me about Svastha')).toMatch(/privacy-first health records/);
    expect(answerFor('What did she get wrong on File Share?')).toMatch(/modelled one upload form/);
    expect(answerFor('What is she looking for?')).toMatch(/grow with a product/);
  });
  it('refuses to guess when the site does not say', () => {
    for (const q of ['what is her salary', 'phone number?', 'favourite movie']) expect(answerFor(q)).toBeNull();
    expect(answerFor('who are the clients by name')).toMatch(/invented names/); // explains the NDA instead of naming anyone
  });
  it('never mentions a phone number or real client names', () => {
    const all = JSON.stringify([ANSWERS, SCRIPT]);
    expect(all).not.toMatch(/\+91|\d{5} ?\d{5}|G2|Artigem|Streamline/);
  });
});

describe('voice recordings', () => {
  const clips = (AUDIO as { clips: Record<string, { text: string; duration: number }> }).clips;
  it('every tour line, answer and the fallback has an up-to-date recording', () => {
    SCRIPT.tour.forEach(c => c.lines.forEach((t, i) => expect(clips[`tour:${c.id}:${i}`]?.text, `tour:${c.id}:${i}`).toBe(t)));
    ANSWERS.forEach((a, i) => expect(clips[`answer:${i}`]?.text, `answer:${i}`).toBe(a.answer));
    expect(clips['notCovered']?.text).toBe(SCRIPT.notCovered);
  });
  it('the tour lasts 60–90 seconds', () => {
    const s = Object.entries(clips)
      .filter(([k]) => k.startsWith('tour:'))
      .reduce((a, [, c]) => a + c.duration, 0);
    expect(s).toBeGreaterThanOrEqual(60);
    expect(s).toBeLessThanOrEqual(90);
  });
});

describe('captions', () => {
  it('highlights words in step with the audio', () => {
    const t = 'Hi, I am Sinchana';
    expect(charAtFraction(t, 0)).toBe(3);
    expect(charAtFraction(t, 1)).toBe(t.length);
    expect(captionHtml(t, 3)).toBe('<span class="vg-said">Hi,</span> I am Sinchana');
    expect(captionHtml('<b>', null)).toBe('&lt;b&gt;');
  });
});

describe('Chitthi', () => {
  it('the contact answer mentions writing a chitthi', () => {
    expect(answerFor('How can I contact her?')).toMatch(/write me a chitthi/);
    expect(answerFor('can I write her a letter')).toMatch(/chitthi/);
  });
});

describe('Résumé and tools answers', () => {
  it('points to the résumé download', () => {
    expect(answerFor('can I download your resume')).toMatch(/download my résumé/);
  });
});
