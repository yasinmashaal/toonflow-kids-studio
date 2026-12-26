#!/usr/bin/env python3
"""Generate ten timed English scene dialogue blocks with free Edge TTS voices."""
from __future__ import annotations
import asyncio, subprocess, tempfile
from pathlib import Path
import edge_tts
from edge_tts.exceptions import EdgeTTSException

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUTPUT = PUBLIC / "kindergarten-ai-lesson.mp3"
SCENE_SECONDS = 18.0
VOICES = {
    "narrator": "en-US-AnaNeural",
    "emma": "en-US-JennyNeural",
    "alex": "en-US-GuyNeural",
    "lucia": "en-US-AriaNeural",
    "leo": "en-US-DavisNeural",
    "dot": "en-US-ChristopherNeural",
    "all": "en-US-AriaNeural",
}
# Each nested list is one 18-second scene. Multi-speaker exchanges stay in sync
# with the matching subtitle and character acting beat in KindergartenAILesson.
SCENES = [
    [("narrator", "Welcome to Sunny Steps Kindergarten! Today, Alex, Lucia, and their friends are going to meet a new classroom helper and discover something called artificial intelligence.")],
    [("emma", "Good morning, everyone! This is Dot. Dot is an AI helper. AI means artificial intelligence. It is a kind of computer technology that can find patterns and help with tasks.")],
    [("alex", "Does Dot think and feel just like me?"), ("emma", "Not like a person. AI does not have feelings. It follows patterns in information and makes predictions or answers.")],
    [("lucia", "Look! We show Dot many pictures of apples and bananas. Dot notices colors, shapes, and other clues. Then it tries to sort a new picture. Let us test it!")],
    [("dot", "I found a pattern! These pictures have round shapes and stems. They may be apples. But I can still make a mistake, so please check my answer.")],
    [("leo", "That red ball looks like an apple from far away!"), ("alex", "Dot made a mistake."), ("emma", "Great noticing! AI can be wrong. People need to check important answers.")],
    [("emma", "AI can help us explain a rainbow, practise words, or think of a story. Clear questions help. We should use kind words and ask a grown-up when we are unsure.")],
    [("lucia", "We never share our home address, phone number, passwords, or private photos with an AI tool. We ask a trusted grown-up before using a new app or website.")],
    [("alex", "So AI is a tool, not a boss! We can learn with it, but we use our own brains, check its answers, and make safe choices with grown-ups.")],
    [("all", "Ask good questions. Be kind. Keep private information safe. Check the answer. And remember: people are responsible for how AI is used. Great learning, everyone!")],
]

async def save_speech(text: str, voice: str, destination: Path) -> None:
    # Edge TTS occasionally closes WebSocket sessions before audio starts.
    # Retry transient failures, then use a stable alternate English voice.
    candidates = [voice, "en-US-AriaNeural", "en-US-JennyNeural"]
    last_error = None
    for candidate in dict.fromkeys(candidates):
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, candidate, rate="+5%").save(str(destination))
                if destination.exists() and destination.stat().st_size > 1024:
                    return
                raise RuntimeError(f"Edge TTS returned an empty audio file for {candidate}")
            except Exception as exc:
                last_error = exc
                if destination.exists():
                    destination.unlink()
                if attempt < 3:
                    await asyncio.sleep(2 ** attempt)
    raise RuntimeError(f"All free Edge TTS retries failed: {last_error}") from last_error

def run(args: list[str]) -> None:
    subprocess.run(args, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)

async def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="toonflow-kindergarten-ai-") as temp:
        td = Path(temp)
        scene_wavs = []
        for scene_no, lines in enumerate(SCENES, start=1):
            line_wavs = []
            for line_no, (speaker, text) in enumerate(lines, start=1):
                mp3 = td / f"s{scene_no:02d}-l{line_no:02d}.mp3"
                wav = td / f"s{scene_no:02d}-l{line_no:02d}.wav"
                await save_speech(text, VOICES[speaker], mp3)
                run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(mp3),
                     "-ar", "44100", "-ac", "2", str(wav)])
                line_wavs.append(wav)
            listing = td / f"scene-{scene_no:02d}.txt"
            listing.write_text("".join(f"file '{w.as_posix()}'\n" for w in line_wavs), encoding="utf-8")
            joined = td / f"scene-{scene_no:02d}-joined.wav"
            padded = td / f"scene-{scene_no:02d}-padded.wav"
            run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat",
                 "-safe", "0", "-i", str(listing), "-c:a", "pcm_s16le", str(joined)])
            probe = subprocess.run(
                ["ffprobe", "-v", "error", "-show_entries", "format=duration",
                 "-of", "default=noprint_wrappers=1:nokey=1", str(joined)],
                check=True, capture_output=True, text=True)
            actual = float(probe.stdout.strip())
            if actual > SCENE_SECONDS - 0.4:
                raise RuntimeError(f"Scene {scene_no} dialogue is {actual:.2f}s; maximum is {SCENE_SECONDS-0.4:.1f}s.")
            run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(joined),
                 "-af", f"apad=pad_dur={SCENE_SECONDS},atrim=duration={SCENE_SECONDS}",
                 "-ar", "44100", "-ac", "2", str(padded)])
            scene_wavs.append(padded)
        concat = td / "all-scenes.txt"
        concat.write_text("".join(f"file '{w.as_posix()}'\n" for w in scene_wavs), encoding="utf-8")
        run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat",
             "-safe", "0", "-i", str(concat), "-codec:a", "libmp3lame",
             "-b:a", "160k", str(OUTPUT)])
    print(f"Generated {OUTPUT}: 10 scenes, 180 seconds, multiple English voices.")
if __name__ == "__main__":
    asyncio.run(main())
