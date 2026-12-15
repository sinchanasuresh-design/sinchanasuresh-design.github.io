#!/usr/bin/env python3
"""
Makes the voice guide's recordings: one MP3 per tour sentence and per answer.

    npm run build:audio            # only (re)records lines whose text or voice changed
    npm run build:audio -- --all   # records everything again

It reads   src/data/voice-script.json  and  src/data/voice-answers.json
and writes public/audio/*.mp3  and  src/data/voice-audio.json (the list the player uses).

The voice is Kokoro-82M (Apache-2.0), a free open-source AI voice that runs on your own
computer: no account, no keys, no cost. First run downloads the voice model (~92 MB) into
.cache/kokoro/. Change VOICE below to try another voice (e.g. "bf_emma", "af_bella").
"""
import hashlib, json, os, re, shutil, subprocess, sys, tempfile, urllib.request
from pathlib import Path

VOICE = os.environ.get("VOICE", "af_heart")   # "Heart": the voice Sinchana picked
LANG = "en-gb" if VOICE.startswith("b") else "en-us"
SPEED = 1.05                                    # slightly brisk, still natural
ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "kokoro"
HF = "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main"
MODEL_BYTES = 92361116                          # onnx/model_quantized.onnx
ENCODING = "v2-44k-loud"                        # changing this re-records everything

def need(path: Path, url: str, size: int | None = None) -> Path:
    if path.exists() and (size is None or path.stat().st_size == size):
        return path
    path.parent.mkdir(parents=True, exist_ok=True)
    print(f"downloading {url.split('/main/')[-1]} …", flush=True)
    tmp = path.with_suffix(".part")
    urllib.request.urlretrieve(url, tmp)
    if size is not None and tmp.stat().st_size != size:
        tmp.unlink(); sys.exit(f"download of {path.name} was incomplete; run again")
    tmp.rename(path)
    return path

def voices_file() -> Path:
    """Kokoro voice styles, packed the way kokoro-onnx reads them."""
    import numpy as np
    out = CACHE / f"voices-{VOICE}.npz"
    CACHE.mkdir(parents=True, exist_ok=True)
    if out.exists():
        return out
    raw = Path(os.environ["KOKORO_VOICE"]) if os.environ.get("KOKORO_VOICE") else need(CACHE / f"{VOICE}.bin", f"{HF}/voices/{VOICE}.bin")
    arr = np.fromfile(raw, dtype=np.float32).reshape(510, 1, 256)
    with open(out, "wb") as f:
        np.savez(f, **{VOICE: arr})
    return out

def encode(samples, rate: int, out: Path) -> None:
    """MP3 at 44.1 kHz, loudness-matched to normal web speech (-16 LUFS), so it is clearly audible
    and plays in every browser. Uses ffmpeg when installed (best); otherwise a simpler built-in path."""
    import numpy as np, soundfile as sf
    if shutil.which("ffmpeg"):
        with tempfile.TemporaryDirectory() as tmp:
            wav = Path(tmp) / "line.wav"
            sf.write(wav, samples, rate)
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav),
                            "-af", "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100", "-ac", "1",
                            "-codec:a", "libmp3lame", "-b:a", "80k", str(out)], check=True)
        return
    # no ffmpeg: gentle compression + make it louder, then 48 kHz MP3
    x = np.asarray(samples, dtype=np.float32)
    x = x / (np.max(np.abs(x)) or 1.0)
    x = np.tanh(2.2 * x) / np.tanh(2.2)          # soft limiter lifts quiet parts, never clips
    x *= 10 ** (-1.5 / 20)
    n = int(len(x) * 48000 / rate)
    x = np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)
    sf.write(out, x, 48000, format="MP3", bitrate_mode="CONSTANT", compression_level=0.3)

def clip_key(kind: str, *parts) -> str:
    return ":".join([kind, *map(str, parts)])

def main() -> None:
    script = json.loads((ROOT / "src/data/voice-script.json").read_text())
    answers = json.loads((ROOT / "src/data/voice-answers.json").read_text())
    lines: dict[str, str] = {}
    for c in script["tour"]:
        for i, t in enumerate(c["lines"]):
            lines[clip_key("tour", c["id"], i)] = t
    for i, a in enumerate(answers):
        lines[clip_key("answer", i)] = a["answer"]
    lines[clip_key("notCovered")] = script["notCovered"]
    lines[clip_key("sample")] = "Hi, this is how I sound."

    out_dir = ROOT / "public/audio"; out_dir.mkdir(parents=True, exist_ok=True)
    manifest_path = ROOT / "src/data/voice-audio.json"
    old = json.loads(manifest_path.read_text()) if manifest_path.exists() else {"clips": {}}
    redo = "--all" in sys.argv

    todo, clips = [], {}
    for key, text in lines.items():
        h = hashlib.sha1(f"{VOICE}|{SPEED}|{ENCODING}|{text}".encode()).hexdigest()[:10]
        name = re.sub(r"[^a-z0-9]+", "-", key.lower()).strip("-") + f"-{h}.mp3"
        prev = old["clips"].get(key)
        if not redo and prev and prev["file"] == name and (out_dir / name).exists():
            clips[key] = prev
        else:
            todo.append((key, text, name))

    if todo:
        import soundfile as sf
        from kokoro_onnx import Kokoro
        model = Path(os.environ["KOKORO_MODEL"]) if os.environ.get("KOKORO_MODEL") else need(CACHE / "model_quantized.onnx", f"{HF}/onnx/model_quantized.onnx", MODEL_BYTES)
        tts = Kokoro(str(model), str(voices_file()))
        for n, (key, text, name) in enumerate(todo, 1):
            samples, rate = tts.create(text, voice=VOICE, speed=SPEED, lang=LANG)
            encode(samples, rate, out_dir / name)
            clips[key] = {"file": name, "duration": round(len(samples) / rate, 2), "text": text}
            print(f"[{n}/{len(todo)}] {key}  {clips[key]['duration']}s", flush=True)

    # remove recordings nothing uses any more
    keep = {c["file"] for c in clips.values()}
    for f in out_dir.glob("*.mp3"):
        if f.name not in keep:
            f.unlink()
    manifest = {"voice": VOICE, "engine": "Kokoro-82M (Apache-2.0)", "speed": SPEED, "clips": dict(sorted(clips.items()))}
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")
    total = sum(c["duration"] for c in clips.values())
    print(f"done: {len(clips)} recordings, {total/60:.1f} min, {len(todo)} new")

if __name__ == "__main__":
    main()
