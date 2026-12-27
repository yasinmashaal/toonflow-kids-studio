#!/usr/bin/env python3
"""Create a ToonFlow phoneme timeline from audio + an exact transcript.

Install locally (no cloud API): python -m pip install bournemouth-forced-aligner
First run downloads its open model weights; subsequent alignment can run offline.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any

from bournemouth_aligner import BFA


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("audio", type=Path, help="Dialogue audio (WAV/FLAC/OGG/MP3)")
    parser.add_argument("transcript", help="Exact words spoken in this audio clip")
    parser.add_argument("--language", default="en-us", help="BFA preset, e.g. en-us or fa")
    parser.add_argument("--output", type=Path, default=None, help="Output JSON path")
    parser.add_argument("--device", default="cpu", choices=["cpu", "cuda", "auto"], help="Inference device (default: cpu)")
    args = parser.parse_args()

    if not args.audio.is_file():
        parser.error(f"Audio file not found: {args.audio}")

    aligner = BFA(preset=args.language, device=args.device)
    audio = aligner.load_audio(str(args.audio))
    result: dict[str, Any] = aligner.process_sentence(args.transcript, audio)

    segments = result.get("segments", [])
    if not segments:
        raise RuntimeError("BFA returned no aligned segments; check the audio and exact transcript.")
    phonemes: list[dict[str, Any]] = []
    words: list[dict[str, Any]] = []
    for segment in segments:
        for item in segment.get("phoneme_ts", []):
            label = str(item.get("ipa_label", "")).strip()
            start = float(item.get("start_ms", 0))
            end = float(item.get("end_ms", 0))
            if item.get("inserted") or not label or end <= start or label.lower() in {"sil", "noise", "breath", "vad_noise"}:
                continue
            phonemes.append({
                "phoneme": label,
                "startMs": round(start, 2),
                "endMs": round(end, 2),
                "confidence": round(float(item.get("confidence", 0)), 4),
            })
        for item in segment.get("words_ts", []):
            words.append({
                "word": str(item.get("word", "")),
                "startMs": round(float(item.get("start_ms", 0)), 2),
                "endMs": round(float(item.get("end_ms", 0)), 2),
            })

    if not phonemes:
        raise RuntimeError("BFA returned no usable phoneme timestamps; inspect its alignment output.")

    bad_segments = [
        index for index, segment in enumerate(segments)
        if segment.get("coverage_analysis", {}).get("bad_alignment", False)
    ]
    warning = "Review low-confidence phonemes and coverage.bad_alignment before production use."
    if bad_segments:
        warning += f" BFA flagged segment indexes: {bad_segments}."

    payload = {
        "schemaVersion": 1,
        "language": args.language,
        "transcript": args.transcript,
        "audioFile": args.audio.name,
        "phonemes": sorted(phonemes, key=lambda x: x["startMs"]),
        "words": sorted(words, key=lambda x: x["startMs"]),
        "coverage": [segment.get("coverage_analysis", {}) for segment in segments],
        "warning": warning,
    }
    output = args.output or args.audio.with_suffix(".toonflow-alignment.json")
    output.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(phonemes)} phoneme cues and {len(words)} word spans to {output}")


if __name__ == "__main__":
    main()
