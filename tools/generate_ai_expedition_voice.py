#!/usr/bin/env python3
"""Generate the AI Expedition's English narrator track with the free Edge TTS endpoint.

This creates a single timed narration track for Remotion. It does not use a paid API.
The voice is configurable through TOONFLOW_TTS_VOICE so a recovered legacy voice can
replace the fallback without changing the episode code.
"""
from __future__ import annotations

import asyncio
import os
import subprocess
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUTPUT = PUBLIC / "ai-expedition-narration.mp3"
VOICE = os.getenv("TOONFLOW_TTS_VOICE", "en-US-JennyNeural")
RATE = os.getenv("TOONFLOW_TTS_RATE", "+12%")

# Each narration is timed to the matching Remotion shot. Keep the narration
# explanatory; the characters' English dialogue remains visible on screen.
SEGMENTS = [
    (12.0, "Welcome to the Future Lab! Today, our team will explore artificial intelligence and discover how a computer can learn from examples."),
    (14.0, "First, here is a big question. How can a computer tell a real cat from a fluffy toy? It looks for clues in the information it sees."),
    (14.0, "Raha begins the experiment. The team shows the computer many examples, then checks which details appear again and again."),
    (15.0, "Meet Zero, our learning robot. It can notice patterns such as ears, eyes, and shapes, but a pattern is not always a perfect answer."),
    (15.0, "In a smart city, artificial intelligence can help people understand information, plan journeys, and solve everyday problems."),
    (16.0, "But AI can make mistakes. A fluffy hat might look a little like a cat in a picture. That is why we must test its answers."),
    (19.0, "The team improves the examples, asks clearer questions, and checks the results. People stay involved because careful human judgement matters."),
    (15.0, "Here is the big lesson: artificial intelligence is a useful tool that learns from examples. We should question its answers, check its work, and use it responsibly."),
]


def run(command: list[str]) -> None:
    subprocess.run(command, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)


async def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="toonflow-tts-") as tmp:
        tmpdir = Path(tmp)
        wav_parts: list[Path] = []
        for index, (duration, text) in enumerate(SEGMENTS, start=1):
            mp3 = tmpdir / f"voice-{index:02d}.mp3"
            wav = tmpdir / f"part-{index:02d}.wav"
            await edge_tts.Communicate(text, VOICE, rate=RATE).save(str(mp3))
            # Pad shorter speech to the shot duration. If a line runs long, fail
            # loudly rather than silently cutting off the narrator.
            probe = subprocess.run(
                ["ffprobe", "-v", "error", "-show_entries", "format=duration",
                 "-of", "default=noprint_wrappers=1:nokey=1", str(mp3)],
                check=True, capture_output=True, text=True,
            )
            actual = float(probe.stdout.strip())
            if actual > duration - 0.15:
                raise RuntimeError(
                    f"Narration segment {index} is {actual:.2f}s but its shot allows "
                    f"{duration:.2f}s. Shorten the text or increase the shot duration."
                )
            run([
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(mp3),
                "-af", f"apad=pad_dur={duration},atrim=duration={duration}",
                "-ar", "44100", "-ac", "2", str(wav),
            ])
            wav_parts.append(wav)

        concat = tmpdir / "concat.txt"
        concat.write_text("".join(f"file '{p.as_posix()}'\n" for p in wav_parts), encoding="utf-8")
        run([
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat",
            "-safe", "0", "-i", str(concat), "-codec:a", "libmp3lame",
            "-b:a", "160k", str(OUTPUT),
        ])
    print(f"Generated {OUTPUT} using {VOICE}")


if __name__ == "__main__":
    asyncio.run(main())
