/* Fallback when a recording can't play: the device's own speech voice (free, built into browsers). */
const synth: SpeechSynthesis | null = 'speechSynthesis' in window ? window.speechSynthesis : null;
export const hasDeviceVoice = (): boolean => !!synth;

/** ranks device voices so the most natural one is used: neural/online (Edge), premium/enhanced (Apple), Google (Chrome) */
export function voiceScore(v: Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService'>): number {
  const n = v.name.toLowerCase(),
    l = (v.lang || '').toLowerCase();
  let s = 0;
  if (/natural|neural/.test(n)) s += 60;
  if (/premium|enhanced|siri/.test(n)) s += 50;
  if (/online/.test(n)) s += 20;
  if (/^google/.test(n)) s += 35;
  if (/samantha|karen|moira|tessa|serena|daniel|rishi|veena|isha|ava|allison|susan|kate|libby|sonia|neerja|aria|jenny/.test(n)) s += 15;
  if (/en[-_]in/.test(l)) s += 10;
  else if (/en[-_](gb|us|au|ie)/.test(l)) s += 4;
  if (!v.localService) s += 3;
  if (
    /espeak|mbrola|compact|zarvox|trinoids|whisper|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|wobble|albert|fred|junior|ralph|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/.test(
      n
    )
  )
    s -= 80;
  return s;
}

let best: SpeechSynthesisVoice | null = null;
const pick = () => {
  if (!synth) return;
  const vs = synth.getVoices().filter(v => /^en/i.test(v.lang));
  best = vs.sort((a, b) => voiceScore(b) - voiceScore(a))[0] ?? null;
};
if (synth) {
  pick();
  synth.addEventListener?.('voiceschanged', pick);
}

export class DeviceVoice {
  private token = 0;
  /** keeps a reference to the current sentence so Chrome does not drop its end event */
  held: SpeechSynthesisUtterance[] = [];
  rate = 1;
  speak(
    text: string,
    hooks: { onStart?: () => void; onWord?: (charIndex: number) => void; onEnd?: () => void; onError?: () => void }
  ): void {
    if (!synth) {
      hooks.onError?.();
      return;
    }
    const my = ++this.token,
      ok = () => my === this.token;
    if (synth.speaking || synth.pending) synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (best) {
      u.voice = best;
      u.lang = best.lang;
    } else u.lang = 'en-IN';
    u.rate = this.rate;
    u.pitch = 1.04;
    u.onstart = () => ok() && hooks.onStart?.();
    u.onboundary = e => ok() && e.name !== 'sentence' && hooks.onWord?.(e.charIndex);
    u.onend = () => ok() && hooks.onEnd?.();
    u.onerror = e => {
      if (ok() && e.error !== 'interrupted' && e.error !== 'canceled') hooks.onError?.();
    };
    this.held = [u]; // keeps Chrome from dropping the end event
    synth.speak(u);
  }
  stop(): void {
    this.token++;
    this.held = [];
    if (synth && (synth.speaking || synth.pending)) synth.cancel();
  }
}
