/* Plays the pre-made AI-voice recordings (public/audio/*.mp3, listed in src/data/voice-audio.json).
   One <audio> element is reused for every clip, so once a tap has started it, iOS Safari lets it keep playing. */
import MANIFEST from '../data/voice-audio.json';
import { config } from '../config';

interface Clip {
  file: string;
  duration: number;
  text: string;
}
const CLIPS = (MANIFEST as { clips: Record<string, Clip> }).clips;

/** the recording for `key`, if one exists and matches the current text (edited text without new audio falls back) */
export function clipFor(key: string, text: string): Clip | null {
  const c = CLIPS[key];
  return c && c.text === text ? c : null;
}
export const voiceName = (): string => (MANIFEST as { voice: string }).voice;

export interface PlayHooks {
  onStart?: () => void;
  onProgress?: (fraction: number) => void;
  onEnd?: () => void;
  onError?: (reason: 'offline' | 'failed') => void;
}

type Ctx = AudioContext;
const AC: (new () => Ctx) | undefined =
  window.AudioContext ?? (window as unknown as { webkitAudioContext?: new () => Ctx }).webkitAudioContext;

/** turns a recording into bytes: a data: address is decoded here, anything else is fetched */
async function bytesOf(src: string): Promise<ArrayBuffer> {
  if (src.startsWith('data:')) {
    const b64 = src.slice(src.indexOf(',') + 1),
      bin = atob(b64),
      out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
  }
  const r = await fetch(src);
  if (!r.ok) throw new Error(String(r.status));
  return r.arrayBuffer();
}

export class RecordingPlayer {
  private audio: HTMLAudioElement | null = null;
  private ctx: Ctx | null = null;
  private node: AudioBufferSourceNode | null = null;
  private raf = 0;
  private token = 0;
  rate = 1;

  private el(): HTMLAudioElement {
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.preload = 'auto';
      (this.audio as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
    }
    return this.audio;
  }

  /** must run inside the tap: wakes the audio system (needed on iPhone) */
  private unlock(): void {
    if (!AC) return;
    try {
      this.ctx ??= new AC();
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      const silent = this.ctx.createBufferSource();
      silent.buffer = this.ctx.createBuffer(1, 1, 22050);
      silent.connect(this.ctx.destination);
      silent.start(0);
    } catch {
      /* no Web Audio: the <audio> element still works */
    }
  }

  /** call inside a tap/click so mobile browsers allow sound */
  play(clip: Clip, hooks: PlayHooks): void {
    this.unlock();
    this.stopNode();
    const a = this.el(),
      my = ++this.token,
      ok = () => my === this.token;
    const src = clip.file.startsWith('data:') ? clip.file : config.AUDIO_BASE + clip.file;
    let fellBack = false;
    // backup path for viewers that block <audio> (e.g. strict embedded previews): decode and play with Web Audio
    const fallback = () => {
      if (!ok() || fellBack) return;
      fellBack = true;
      a.pause();
      void this.playWebAudio(src, my, hooks);
    };
    a.onplaying = () => ok() && hooks.onStart?.();
    a.ontimeupdate = () => ok() && a.duration && hooks.onProgress?.(a.currentTime / a.duration);
    a.onended = () => {
      if (ok()) {
        hooks.onProgress?.(1);
        hooks.onEnd?.();
      }
    };
    a.onerror = fallback;
    a.src = src;
    a.playbackRate = this.rate;
    a.play().catch((e: unknown) => ((e as DOMException)?.name === 'AbortError' ? undefined : fallback()));
  }

  private async playWebAudio(src: string, my: number, hooks: PlayHooks): Promise<void> {
    const ok = () => my === this.token;
    const fail = () => ok() && hooks.onError?.(navigator.onLine ? 'failed' : 'offline');
    if (!AC) {
      fail();
      return;
    }
    // never wait forever: if the browser keeps audio asleep or the file never arrives, move on to the next fallback
    const within = <T>(p: Promise<T>, ms: number) =>
      Promise.race([p, new Promise<never>((_, no) => window.setTimeout(() => no(new Error('timeout')), ms))]);
    try {
      this.ctx ??= new AC();
      if (this.ctx.state === 'suspended') await within(this.ctx.resume(), 1500);
      if (this.ctx.state !== 'running') throw new Error('audio is asleep');
      const buf = await within(
        bytesOf(src).then(b => this.ctx!.decodeAudioData(b)),
        8000
      );
      if (!ok()) return;
      const node = this.ctx.createBufferSource();
      node.buffer = buf;
      node.playbackRate.value = this.rate;
      node.connect(this.ctx.destination);
      const t0 = this.ctx.currentTime;
      node.onended = () => {
        if (ok() && this.node === node) {
          cancelAnimationFrame(this.raf);
          hooks.onProgress?.(1);
          hooks.onEnd?.();
        }
      };
      node.start();
      this.node = node;
      hooks.onStart?.();
      const tick = () => {
        if (!ok() || !this.ctx) return;
        hooks.onProgress?.(Math.min(1, ((this.ctx.currentTime - t0) * this.rate) / buf.duration));
        this.raf = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      fail();
    }
  }

  /** start fetching the next clip so there is no gap */
  preload(clip: Clip | null): void {
    if (!clip || clip.file.startsWith('data:')) return;
    const l = document.createElement('link');
    l.rel = 'prefetch';
    l.as = 'audio';
    l.href = config.AUDIO_BASE + clip.file;
    document.head.appendChild(l);
  }

  setRate(r: number): void {
    this.rate = r;
    if (this.audio) this.audio.playbackRate = r;
    if (this.node) this.node.playbackRate.value = r;
  }

  private stopNode(): void {
    cancelAnimationFrame(this.raf);
    if (this.node) {
      try {
        this.node.onended = null;
        this.node.stop();
      } catch {
        /* already stopped */
      }
      this.node = null;
    }
  }

  stop(): void {
    this.token++;
    this.stopNode();
    if (this.audio) {
      this.audio.pause();
      this.audio.removeAttribute('src');
      this.audio.load();
    }
  }
}
