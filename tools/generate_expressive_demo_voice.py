import asyncio
import json
import pathlib
import subprocess
import tempfile
import edge_tts

OUT = pathlib.Path("public/expressive-demo")
LINES = [
    ("ساعت شهر خوابیده؛ همه دیر رسیدن!", "fa-IR-FaridNeural"),
    ("نگران نباش، اول باید بفهمیم مشکل از کجاست.", "fa-IR-DilaraNeural"),
    ("درست شد! گاهی یک راه‌حل ساده کافیه.", "fa-IR-FaridNeural"),
]

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    timings = []
    with tempfile.TemporaryDirectory() as work:
        for i, (line, voice) in enumerate(LINES):
            raw = pathlib.Path(work)/f"{i}.mp3"
            boundaries = []
            with raw.open("wb") as target:
                async for part in edge_tts.Communicate(line, voice, rate="+0%", boundary="WordBoundary").stream():
                    if part["type"] == "audio":
                        target.write(part["data"])
                    elif part["type"] == "WordBoundary":
                        boundaries.append((part["offset"]/10_000_000, part["duration"]/10_000_000))
            duration = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(raw)], text=True))
            tempo = max(1.0, duration / 5.3)
            if tempo > 2:
                raise RuntimeError(f"Line {i} too long: {duration}")
            subprocess.run(["ffmpeg","-v","error","-y","-i",str(raw),"-af",f"atempo={tempo},adelay=650:all=1,apad","-t","8","-codec:a","libmp3lame","-q:a","2",str(OUT/f"line-{i}.mp3")],check=True)
            words = line.split()
            if len(boundaries) == len(words):
                intervals = [{"start": .65 + a/tempo, "end": .65 + (a+b)/tempo} for a,b in boundaries]
            else:
                total = sum(len(w) for w in words)
                time = .65
                intervals = []
                for word in words:
                    end = time + duration/tempo * len(word)/total
                    intervals.append({"start":time,"end":end})
                    time=end
            timings.append({"duration":duration/tempo,"words":intervals})
            print(f"Line {i}: source={duration:.2f}s tempo={tempo:.2f}")
    (OUT/"timings.json").write_text(json.dumps(timings),encoding="utf-8")

if __name__ == "__main__":
    asyncio.run(main())
