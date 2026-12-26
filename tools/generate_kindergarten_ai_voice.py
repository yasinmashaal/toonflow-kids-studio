#!/usr/bin/env python3
"""Build a timed, multi-character English dialogue track for the kindergarten AI lesson.
Uses the free Edge TTS endpoint; no paid API or external generation credits.
"""
from __future__ import annotations
import asyncio, subprocess, tempfile
from pathlib import Path
import edge_tts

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
LINES = [
    ("narrator", "Welcome to Sunny Steps Kindergarten! Today, Alex, Lucia, and their friends are going to meet a new classroom helper and discover something called artificial intelligence."),
    ("emma", "Good morning, everyone! This is Dot. Dot is an AI helper. AI means artificial intelligence. It is a kind of computer technology that can find patterns and help with tasks."),
    ("alex", "Does Dot think and feel just like me?"),
    ("emma", "Not like a person. AI does not have feelings. It follows patterns in information and makes predictions or answers."),
    ("lucia", "Look! We show Dot many pictures of apples and bananas. Dot notices colors, shapes, and other clues. Then it tries to sort a new picture. Let us test it!"),
    ("dot", "I found a pattern! These pictures have round shapes and stems. They may be apples. But I can still make a mistake, so please check my answer."),
    ("leo", "That red ball looks like an apple from far away!"),
    ("alex", "Dot made a mistake."),
    ("emma", "Great noticing! AI can be wrong. People need to check important answers."),
    ("emma", "AI can help us explain a rainbow, practise words, or think of a story. Clear questions help. We should use kind words and ask a grown-up when we are unsure."),
    ("lucia", "We never share our home address, phone number, passwords, or private photos with an AI tool. We ask a trusted grown-up before using a new app or website."),
    ("alex", "So AI is a tool, not a boss! We can learn with it, but we use our own brains, check its answers, and make safe choices with grown-ups."),
    ("all", "Ask good questions. Be kind. Keep private information safe. Check the answer. And remember: people are responsible for how AI is used. Great learning, everyone!"),
]

def run(args: list[str]) -> None:
    subprocess.run(args, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)

async def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="toonflow-kindergarten-ai-") as temp:
        tempdir = Path(temp)
        chunks: list[Path] = []
        cursor = 0.0
        for i, (speaker, text) in enumerate(LINES, start=1):
            mp3 = tempdir / f"line-{i:02d}.mp3"
            wav = tempdir / f"line-{i:02d}-padded.wav"
            await edge_tts.Communicate(text, VOICES[speaker], rate="+5%").save(str(mp3))
            probe = subprocess.run(
                ["ffprobe", "-v", "error", "-show_entries", "format=duration",
                 "-of", "default=noprint_wrappers=1:nokey=1", str(mp3)],
                check=True, capture_output=True, text=True,
            )
            duration = float(probe.stdout.strip())
            # Lines are placed in sequence inside the 10 x 18-second scene timeline.
            # Reserve at least 0.6 seconds for a natural pause after each utterance.
            if duration > SCENE_SECONDS - 0.6:
                raise RuntimeError(f"Dialogue line {i} is too long ({duration:.1f}s) for its scene.")
            run([
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(mp3),
                "-af", f"apad=pad_dur={SCENE_SECONDS},atrim=duration={SCENE_SECONDS}",
                "-ar", "44100", "-ac", "2", str(wav),
            ])
            chunks.append(wav)
        concat = tempdir / "concat.txt"
        concat.write_text("".join(f"file '{p.as_posix()}'\n" for p in chunks), encoding="utf-8")
        run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat",
             "-safe", "0", "-i", str(concat), "-codec:a", "libmp3lame",
             "-b:a", "160k", str(OUTPUT)])
    print(f"Generated {OUTPUT} ({len(LINES)} English voice lines; {len(LINES)*SCENE_SECONDS:.0f}s timeline).")

if __name__ == "__main__":
    asyncio.run(main())
