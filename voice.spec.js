import fs from 'node:fs';
import { test, expect } from '@playwright/test';
import { FAKE_SPEECH, FAKE_AUDIO } from './helpers.js';

// offline support would answer some requests itself; keep it out so each test controls the network
test.use({ serviceWorkers: 'block' });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(FAKE_SPEECH);
  await page.addInitScript(FAKE_AUDIO);
});

test('nothing plays until a button is pressed; clearly labelled as an AI voice', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => window.__audio.length + window.__speech.length)).toBe(0);
  await page.locator('#vgFab').click();
  await expect(page.locator('#vgPanel')).toBeVisible();
  await expect(page.locator('.vg-ai')).toHaveText('AI voice');
  await expect(page.locator('.vg-label')).toHaveText(/Not her real voice/);
  await expect(page.locator('#vgChapter')).toHaveText(/About (60|65|70|75|80|85|90) seconds/);
});

test('tour plays the AI-voice recordings in order and follows the pages', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Hear a short audio tour/ }).click();
  await expect(page.locator('#vgCaption')).toHaveText(/Thanks for listening/, { timeout: 20000 });
  await expect(page).toHaveURL(/\/about\/$/);
  const played = await page.evaluate(() => window.__audio.map(a => a.src));
  expect(played[0]).toMatch(/^tour-intro-0-/);
  expect(played.at(-1)).toMatch(/^tour-outro-/);
  expect(played.length).toBeGreaterThanOrEqual(15);
  expect(await page.evaluate(() => window.__speech.length)).toBe(0); // the device voice wasn't needed
  await expect(page.locator('#vgPanel')).toBeVisible();
});

test('if a recording cannot load at all, it switches to the device voice', async ({ page }) => {
  await page.route('**/audio/**', route => route.abort());
  await page.goto('/');
  await page.evaluate(() => (window.__audioFail = true));
  await page.locator('#vgFab').click();
  await page.locator('#vgPlay').click();
  await expect(page.locator('#vgStatus')).toHaveText(/uses your device’s voice/);
  await expect.poll(() => page.evaluate(() => window.__speech.filter(x => x !== 'cancel').length)).toBeGreaterThan(0);
});

test('muted: captions keep going without any sound', async ({ page }) => {
  await page.goto('/');
  await page.locator('#vgFab').click();
  await page.locator('#vgMute').click();
  await page.locator('#vgPlay').click();
  await expect(page.locator('#vgCaption')).not.toHaveText(/Press play/);
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.__audio.length + window.__speech.filter(x => x !== 'cancel').length)).toBe(0);
  await page.reload();
  expect(await page.evaluate(() => localStorage.getItem('voice-muted'))).toBe('true');
});

test('ask: answers from the site in the AI voice, and says so when it does not know', async ({ page }) => {
  await page.goto('/');
  await page.locator('#vgFab').click();
  await page.locator('#vgTabAsk').click();
  await page.locator('.vg-chip', { hasText: 'Tell me about Svastha' }).click();
  await expect(page.locator('.vg-a')).toHaveText(/privacy-first health records app/);
  await expect.poll(() => page.evaluate(() => window.__audio.at(-1)?.src)).toMatch(/^answer-/);
  await page.fill('#vgQ', 'what is her phone number');
  await page.locator('.vg-send').click();
  await expect(page.locator('.vg-a')).toHaveText(/not something I've covered/);
  await expect.poll(() => page.evaluate(() => window.__audio.at(-1)?.src)).toMatch(/^notcovered-/);
});

test('speed and voice choice are remembered', async ({ page }) => {
  await page.goto('/');
  await page.locator('#vgFab').click();
  await page.selectOption('#vgSpeed', '1.25');
  await page.selectOption('#vgVoice', 'device');
  await page.reload();
  await page.locator('#vgFab').click();
  await expect(page.locator('#vgSpeed')).toHaveValue('1.25');
  await expect(page.locator('#vgVoice')).toHaveValue('device');
});

test('every recording exists and the browser can decode it', async ({ page, request }) => {
  const manifest = JSON.parse(fs.readFileSync('src/data/voice-audio.json', 'utf8'));
  const clips = Object.values(manifest.clips);
  for (const c of clips) expect((await request.get(`/audio/${c.file}`)).ok(), c.file).toBeTruthy();
  await page.goto('/');
  const first = clips[0];
  const seconds = await page.evaluate(
    src =>
      new Promise((ok, fail) => {
        const a = document.createElement('audio'); // a plain element, not the test's stand-in player
        a.preload = 'metadata';
        a.src = src;
        a.onloadedmetadata = () => ok(a.duration);
        a.onerror = () => fail(new Error('could not decode ' + src));
      }),
    `/audio/${first.file}`
  );
  expect(Math.abs(seconds - first.duration)).toBeLessThan(0.5);
});

test('where a viewer blocks normal audio, the recording still plays through Web Audio', async ({ browser }) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  // pretend to be a strict embedded viewer: <audio> may not load anything
  await page.route('http://localhost:4321/**', async route => {
    const res = await route.fetch();
    const headers = { ...res.headers() };
    if ((headers['content-type'] ?? '').includes('text/html')) headers['content-security-policy'] = "media-src 'none'";
    await route.fulfill({ response: res, headers });
  });
  await page.addInitScript(() => {
    window.__webAudioStarts = 0;
    const orig = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...a) {
      if (this.buffer && this.buffer.duration > 0.5) window.__webAudioStarts++;
      return orig.apply(this, a);
    };
  });
  await page.goto('/');
  await page.locator('#vgFab').click();
  await page.locator('#vgPlay').click();
  await expect.poll(() => page.evaluate(() => window.__webAudioStarts), { timeout: 10000 }).toBeGreaterThan(0);
  await expect(page.locator('#vgStatus')).not.toHaveText(/device’s voice/);
  await expect(page.locator('#vgCaption .vg-said')).toBeVisible({ timeout: 5000 }); // words light up as it plays
  await ctx.close();
});
