/* Ask by voice, where the browser supports speech recognition (Chrome, Edge, Safari). */
type Rec = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};
const Ctor =
  (window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec }).SpeechRecognition ??
  (window as unknown as { webkitSpeechRecognition?: new () => Rec }).webkitSpeechRecognition;
export const canListen = (): boolean => !!Ctor;

export function listen(hooks: { onText: (t: string, final: boolean) => void; onError: () => void; onEnd: () => void }): () => void {
  if (!Ctor) {
    hooks.onError();
    return () => {};
  }
  const rec = new Ctor();
  rec.lang = 'en-IN';
  rec.interimResults = true;
  rec.maxAlternatives = 1;
  rec.onresult = e => {
    const r = e.results[e.results.length - 1]!;
    hooks.onText(r[0]!.transcript, r.isFinal);
  };
  rec.onerror = hooks.onError;
  rec.onend = hooks.onEnd;
  rec.start();
  return () => rec.stop();
}
