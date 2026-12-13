/* ==========================================================================
   VOICE GUIDE — "Hear it from me"
   Guided tour + "Ask anything", read in a natural AI voice from pre-made recordings
   (public/audio/, made by `npm run build:audio`). What it says lives in
   src/data/voice-script.json and src/data/voice-answers.json.
   Fallback chain: AI-voice recording → the device's own voice → captions only.
   Nothing plays until the visitor presses a button.
   ========================================================================== */
import { navigate } from 'astro:transitions/client';
import SCRIPT from '../data/voice-script.json';
import ANSWERS from '../data/voice-answers.json';
import { config } from '../config';
import { urlFor, idFor } from '../lib/routes';
import { esc, reduceMotion } from '../lib/dom';
import { captionHtml, charAtFraction } from './captions';
import { RecordingPlayer, clipFor } from './ttsClient';
import { DeviceVoice, hasDeviceVoice } from './fallbackTts';
import { canListen, listen } from './recognition';
import { matchAnswer, type Answer } from './askPanel';

interface Chapter {
  id: string;
  title: string;
  page: string;
  lines: string[];
}
type Engine = 'recording' | 'device' | 'captions';
interface Line {
  key: string;
  text: string;
}

const store = {
  get<T>(k: string, d: T): T {
    try {
      const v = localStorage.getItem(`voice-${k}`);
      return v === null ? d : (JSON.parse(v) as T);
    } catch {
      return d;
    }
  },
  set(k: string, v: unknown): void {
    try {
      localStorage.setItem(`voice-${k}`, JSON.stringify(v));
    } catch {
      /* storage unavailable */
    }
  }
};

(function start() {
  const host = document.getElementById('vg-root');
  if (!config.ENABLE_AI_VOICE || !host || host.firstChild) return;
  const chapters = SCRIPT.tour as Chapter[];
  const answers = ANSWERS as Answer[];
  const lines = chapters.flatMap((c, ci) => c.lines.map((t, i) => ({ ci, key: `tour:${c.id}:${i}`, text: t })));
  const tourSeconds =
    Math.round(lines.reduce((a, l) => a + (clipFor(l.key, l.text)?.duration ?? l.text.split(/\s+/).length * 0.4), 0) / 5) * 5;

  /* ---------- UI ---------- */
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'vg-fab';
  fab.id = 'vgFab';
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML =
    '<span class="vg-fab-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/></svg></span><span class="vg-fab-t">Hear it from me</span>';
  const panel = document.createElement('section');
  panel.className = 'vg-panel';
  panel.id = 'vgPanel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Voice guide');
  panel.innerHTML = `
    <header class="vg-head">
      <div><strong>Voice guide <span class="vg-ai">AI voice</span></strong><span class="vg-label">${esc(SCRIPT.label)}</span></div>
      <button type="button" class="vg-x" aria-label="Close voice guide">✕</button>
    </header>
    <div class="vg-tabs" role="tablist" aria-label="Voice guide mode">
      <button type="button" role="tab" id="vgTabTour" aria-controls="vgTour" aria-selected="true">Guided tour</button>
      <button type="button" role="tab" id="vgTabAsk" aria-controls="vgAsk" aria-selected="false" tabindex="-1">Ask anything</button>
    </div>
    <div class="vg-body" id="vgTour" role="tabpanel" aria-labelledby="vgTabTour">
      <p class="vg-chapter" id="vgChapter">About ${tourSeconds} seconds · ${chapters.length} short chapters</p>
      <p class="vg-caption" id="vgCaption" aria-live="polite">Press play to start the tour.</p>
      <div class="vg-bar" aria-hidden="true"><span id="vgProgress"></span></div>
      <p class="vg-status" id="vgStatus" role="status"></p>
      <div class="vg-ctrls">
        <button type="button" class="vg-play" id="vgPlay" aria-label="Play tour">▶</button>
        <button type="button" class="vg-btn" id="vgReplay" aria-label="Restart tour">↺</button>
        <label class="vg-speed">Speed
          <select id="vgSpeed"><option value="0.75">0.75×</option><option value="0.9">0.9×</option><option value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select>
        </label>
        <button type="button" class="vg-btn" id="vgMute" aria-pressed="false" aria-label="Mute voice (captions continue)">🔊</button>
      </div>
      <label class="vg-voice">Voice
        <select id="vgVoice"><option value="recording">Natural AI voice</option>${hasDeviceVoice() ? '<option value="device">Your device’s voice</option>' : ''}</select>
      </label>
      <label class="vg-follow"><input type="checkbox" id="vgFollow" checked> Open each project as it's mentioned</label>
      <ol class="vg-chapters" id="vgChapters">${chapters.map((c, i) => `<li><button type="button" data-ch="${i}">${esc(c.title)}</button></li>`).join('')}</ol>
      <details class="vg-transcript"><summary>Transcript</summary>
        ${chapters.map(c => `<h3>${esc(c.title)}</h3><p>${c.lines.map(esc).join(' ')}</p>`).join('')}
      </details>
    </div>
    <div class="vg-body" id="vgAsk" role="tabpanel" aria-labelledby="vgTabAsk" hidden>
      <p class="vg-hint">Answers come only from what's on this site.</p>
      <div class="vg-chips">${SCRIPT.suggestions.map(s => `<button type="button" class="vg-chip">${esc(s)}</button>`).join('')}</div>
      <form class="vg-form" id="vgForm">
        <label for="vgQ" class="vg-sr">Your question</label>
        <input id="vgQ" type="text" maxlength="500" autocomplete="off" placeholder="Ask about my work…">
        <button type="button" class="vg-btn" id="vgMic" aria-label="Ask by voice" ${canListen() ? '' : 'hidden'}>🎤</button>
        <button type="submit" class="vg-send">Ask</button>
      </form>
      <div class="vg-answer" id="vgAnswer" aria-live="polite"></div>
    </div>`;
  host.append(fab, panel);
  if (reduceMotion()) panel.classList.add('vg-still');

  const $ = <T extends HTMLElement = HTMLElement>(s: string) => panel.querySelector<T>(s)!;
  const playBtn = $<HTMLButtonElement>('#vgPlay'),
    caption = $('#vgCaption'),
    chapterEl = $('#vgChapter'),
    prog = $('#vgProgress'),
    status = $('#vgStatus');
  const muteBtn = $<HTMLButtonElement>('#vgMute'),
    speedSel = $<HTMLSelectElement>('#vgSpeed'),
    voiceSel = $<HTMLSelectElement>('#vgVoice'),
    follow = $<HTMLInputElement>('#vgFollow');
  const setStatus = (t: string) => {
    status.textContent = t;
  };

  /* the hero's "Hear a short audio tour" link, added each time the home page is shown */
  const addHero = () => {
    const s = document.querySelector('#v-home .hero-me .status');
    if (!s || s.parentElement?.querySelector('.vg-hero')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'vg-hero';
    b.innerHTML = '<span aria-hidden="true">▶</span> Hear a short audio tour';
    s.insertAdjacentElement('afterend', b);
    b.addEventListener('click', () => {
      open('tour');
      play(0);
    });
  };
  document.addEventListener('astro:page-load', addHero);
  addHero();

  /* ---------- open / close / tabs ---------- */
  let lastFocus: HTMLElement | null = null;
  function open(tab: 'tour' | 'ask' = 'tour'): void {
    lastFocus = document.activeElement as HTMLElement | null;
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    fab.classList.add('on');
    setTab(tab);
    (tab === 'ask' ? $('#vgQ') : playBtn).focus();
  }
  function close(): void {
    pause();
    stopSound();
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
    fab.classList.remove('on');
    (lastFocus ?? fab).focus();
  }
  function setTab(t: 'tour' | 'ask'): void {
    const tour = t === 'tour';
    $('#vgTabTour').setAttribute('aria-selected', String(tour));
    $('#vgTabAsk').setAttribute('aria-selected', String(!tour));
    $('#vgTabTour').tabIndex = tour ? 0 : -1;
    $('#vgTabAsk').tabIndex = tour ? -1 : 0;
    $('#vgTour').hidden = !tour;
    $('#vgAsk').hidden = tour;
  }
  fab.addEventListener('click', () => (panel.hidden ? open('tour') : close()));
  $('.vg-x').addEventListener('click', close);
  $('#vgTabTour').addEventListener('click', () => setTab('tour'));
  $('#vgTabAsk').addEventListener('click', () => {
    pause();
    setTab('ask');
  });
  $('.vg-tabs').addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const toAsk = $('#vgTabAsk').getAttribute('aria-selected') !== 'true';
    (toAsk ? $('#vgTabAsk') : $('#vgTabTour')).click();
    (toAsk ? $('#vgTabAsk') : $('#vgTabTour')).focus();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) close();
  });

  /* ---------- sound: recording → device voice → captions only ---------- */
  const rec = new RecordingPlayer(),
    dev = new DeviceVoice();
  let muted = store.get('muted', false),
    rate = store.get('rate', 1);
  let engine: Engine = store.get<Engine>('engine', 'recording');
  if (engine === 'device' && !hasDeviceVoice()) engine = 'recording';
  speedSel.value = String(rate);
  voiceSel.value = engine;
  rec.setRate(rate);
  dev.rate = rate;
  const renderMute = () => {
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', muted ? 'Unmute voice' : 'Mute voice (captions continue)');
  };
  renderMute();

  let token = 0,
    timer = 0;
  const stopSound = () => {
    token++;
    window.clearTimeout(timer);
    rec.stop();
    dev.stop();
  };

  /** speaks one line with the best engine available; falls back by itself if one fails */
  function say(line: Line, hooks: { onWord?: (charIndex: number) => void; onEnd?: () => void }): void {
    const my = ++token,
      ok = () => my === token;
    window.clearTimeout(timer);
    const captionsOnly = () => {
      timer = window.setTimeout(() => ok() && hooks.onEnd?.(), Math.max(1400, (line.text.split(/\s+/).length * 400) / rate));
    };
    const viaDevice = () => {
      if (!hasDeviceVoice()) {
        setStatus('Showing captions only: this browser has no voice.');
        captionsOnly();
        return;
      }
      dev.speak(line.text, {
        onWord: c => ok() && hooks.onWord?.(c),
        onEnd: () => ok() && hooks.onEnd?.(),
        onError: () => {
          if (ok()) {
            setStatus('Showing captions only.');
            captionsOnly();
          }
        }
      });
    };
    if (muted) {
      captionsOnly();
      return;
    }
    const clip = engine === 'recording' ? clipFor(line.key, line.text) : null;
    if (!clip) {
      viaDevice();
      return;
    }
    setStatus('');
    const slow = window.setTimeout(() => ok() && setStatus('Loading the voice…'), 600);
    rec.play(clip, {
      onStart: () => {
        window.clearTimeout(slow);
        if (ok()) setStatus('');
      },
      onProgress: f => ok() && hooks.onWord?.(charAtFraction(line.text, f)),
      onEnd: () => ok() && hooks.onEnd?.(),
      onError: why => {
        window.clearTimeout(slow);
        if (!ok()) return;
        setStatus(
          why === 'offline'
            ? 'You seem to be offline, so this uses your device’s voice.'
            : 'The recording didn’t load, so this uses your device’s voice.'
        );
        viaDevice();
      }
    });
  }

  /* ---------- guided tour ---------- */
  let idx = 0,
    playing = false;
  const chBtns = Array.from(panel.querySelectorAll<HTMLButtonElement>('#vgChapters button'));
  const go = (page: string) => {
    if (idFor(location.pathname) !== page) void navigate(urlFor(page));
  };
  function showLine(i: number, at: number | null = null): void {
    const L = lines[i];
    if (!L) return;
    chapterEl.textContent = `${L.ci + 1} of ${chapters.length} · ${chapters[L.ci]!.title}`;
    caption.innerHTML = captionHtml(L.text, at);
    prog.style.width = `${((i + 1) / lines.length) * 100}%`;
    chBtns.forEach((b, k) => b.toggleAttribute('aria-current', k === L.ci));
  }
  function speakFrom(i: number): void {
    if (i >= lines.length) {
      playing = false;
      idx = 0;
      playBtn.textContent = '▶';
      playBtn.setAttribute('aria-label', 'Play tour again');
      caption.textContent = 'That’s the tour. Thanks for listening!';
      return;
    }
    idx = i;
    const L = lines[i]!;
    if (follow.checked && (i === 0 || lines[i - 1]!.ci !== L.ci)) go(chapters[L.ci]!.page);
    showLine(i);
    const next = lines[i + 1];
    if (next) rec.preload(clipFor(next.key, next.text));
    say(L, {
      onWord: at => showLine(i, at),
      onEnd: () => {
        if (playing) speakFrom(i + 1);
      }
    });
  }
  function play(from?: number): void {
    if (typeof from === 'number') idx = from;
    playing = true;
    playBtn.textContent = '❚❚';
    playBtn.setAttribute('aria-label', 'Pause tour');
    speakFrom(idx);
  }
  function pause(): void {
    if (!playing) return;
    playing = false;
    stopSound();
    playBtn.textContent = '▶';
    playBtn.setAttribute('aria-label', 'Resume tour');
  }
  const restart = () => {
    stopSound();
    play(idx);
  };
  playBtn.addEventListener('click', () => (playing ? pause() : play()));
  $('#vgReplay').addEventListener('click', () => {
    stopSound();
    play(0);
  });
  speedSel.addEventListener('change', () => {
    rate = Number(speedSel.value);
    store.set('rate', rate);
    rec.setRate(rate);
    dev.rate = rate;
    if (playing && engine === 'device') restart();
  });
  muteBtn.addEventListener('click', () => {
    muted = !muted;
    store.set('muted', muted);
    renderMute();
    if (playing) restart();
  });
  voiceSel.addEventListener('change', () => {
    engine = voiceSel.value as Engine;
    store.set('engine', engine);
    if (playing) restart();
    else say({ key: 'sample', text: 'Hi, this is how I sound.' }, {});
  });
  chBtns.forEach(b =>
    b.addEventListener('click', () => {
      const ci = Number(b.dataset.ch);
      stopSound();
      play(lines.findIndex(l => l.ci === ci));
    })
  );

  /* ---------- ask anything ---------- */
  const ansEl = $('#vgAnswer');
  function ask(raw: string): void {
    const q = raw.trim().slice(0, 500);
    if (!q) return;
    pause();
    const i = matchAnswer(q, answers),
      a = answers[i];
    const text = a ? a.answer : SCRIPT.notCovered;
    ansEl.innerHTML =
      `<p class="vg-q">“${esc(q)}”</p><p class="vg-a">${esc(text)}</p>` +
      (a?.page
        ? `<button type="button" class="vg-link" data-page="${esc(a.page)}">Open this part of the site →</button>`
        : `<p class="vg-links"><a href="mailto:sinchanasuresh417@gmail.com">Email</a> · <a href="https://linkedin.com/in/sinchana-s-suresh" target="_blank" rel="noopener">LinkedIn</a></p>`);
    ansEl.querySelector<HTMLButtonElement>('.vg-link')?.addEventListener('click', e => go((e.currentTarget as HTMLElement).dataset.page!));
    say({ key: a ? `answer:${i}` : 'notCovered', text }, {});
  }
  panel.querySelectorAll<HTMLButtonElement>('.vg-chip').forEach(c =>
    c.addEventListener('click', () => {
      $<HTMLInputElement>('#vgQ').value = c.textContent ?? '';
      ask(c.textContent ?? '');
    })
  );
  $('#vgForm').addEventListener('submit', e => {
    e.preventDefault();
    ask($<HTMLInputElement>('#vgQ').value);
  });

  let stopListening: (() => void) | null = null;
  const mic = $<HTMLButtonElement>('#vgMic');
  mic.addEventListener('click', () => {
    if (stopListening) {
      stopListening();
      return;
    }
    mic.classList.add('listening');
    mic.setAttribute('aria-label', 'Stop listening');
    stopListening = listen({
      onText: (t, final) => {
        $<HTMLInputElement>('#vgQ').value = t;
        if (final) ask(t);
      },
      onError: () => {
        ansEl.innerHTML = '<p class="vg-a">I couldn’t hear that. Try typing your question instead.</p>';
      },
      onEnd: () => {
        stopListening = null;
        mic.classList.remove('listening');
        mic.setAttribute('aria-label', 'Ask by voice');
      }
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
})();
