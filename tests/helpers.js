export const PAGES = [
  { path: '/', h1: /product designer/i },
  { path: '/work/file-share/', h1: /Three upload flows/i },
  { path: '/work/bandwidth-auction/', h1: /./ },
  { path: '/work/svastha/', h1: /./ },
  { path: '/work/hobbyme/', h1: /./ },
  { path: '/about/', h1: /./ }
];
/* a pretend speech engine, so the voice guide can be tested without sound */
export const FAKE_SPEECH = `(() => {
  const log = window.__speech = []; let q = [], busy = false;
  const V = (name, lang) => ({ name, lang, localService: true, default: false, voiceURI: name });
  const voices = [V('eSpeak English','en-GB'), V('Microsoft Neerja Online (Natural) - English (India)','en-IN'), V('Google UK English Female','en-GB')];
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  const run = () => { if (busy || !q.length) return; const u = q.shift(); busy = true;
    setTimeout(() => { u.onstart && u.onstart(); setTimeout(() => { busy = false; u.onend && u.onend(); run(); }, 30); }, 5); };
  Object.defineProperty(window, 'speechSynthesis', { value: {
    get speaking() { return busy; }, get pending() { return q.length > 0; }, getVoices: () => voices, addEventListener() {},
    speak(u) { q.push(u); log.push({ text: u.text, voice: u.voice && u.voice.name }); run(); },
    cancel() { log.push('cancel'); q = []; busy = false; } } });
})();`;

/* a pretend audio player, so the voice guide's recordings can be tested quickly and silently */
export const FAKE_AUDIO = `(() => {
  const log = window.__audio = [];
  const Real = window.Audio;
  window.Audio = function () {
    const a = new Real();
    a.play = function () {
      log.push({ src: this.src.split('/').pop(), rate: this.playbackRate });
      const el = this;
      if (window.__audioFail) { setTimeout(() => el.onerror && el.onerror(new Event('error')), 5); return Promise.resolve(); }
      setTimeout(() => { el.onplaying && el.onplaying(); setTimeout(() => el.onended && el.onended(), 25); }, 5);
      return Promise.resolve();
    };
    a.pause = function () {};
    return a;
  };
})();`;
