import asyncio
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
    with tempfile.TemporaryDirectory() as work:
        for i, (line, voice) in enumerate(LINES):
            raw = pathlib.Path(work)/f"{i}.mp3"
            await edge_tts.Communicate(line, voice, rate="+0%").save(str(raw))
            duration = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(raw)], text=True))
            tempo = max(1.0, duration / 5.3)
            if tempo > 2:
                raise RuntimeError(f"Line {i} too long: {duration}")
            subprocess.run(["ffmpeg","-v","error","-y","-i",str(raw),"-af",f"atempo={tempo},adelay=650:all=1,apad","-t","8","-codec:a","libmp3lame","-q:a","2",str(OUT/f"line-{i}.mp3")],check=True)
            print(f"Line {i}: source={duration:.2f}s tempo={tempo:.2f}")

if __name__ == "__main__":
    asyncio.run(main())
