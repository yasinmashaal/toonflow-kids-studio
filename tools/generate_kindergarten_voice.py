#!/usr/bin/env python3
"""Generate a free English narrator track for the Kindergarten Day episode."""
import asyncio, json, os, subprocess
from pathlib import Path
import edge_tts

ROOT=Path(__file__).resolve().parents[1]
PUBLIC=ROOT/"public"
OUT=PUBLIC/"kindergarten-narration.mp3"
VOICE=os.getenv("TOONFLOW_KINDERGARTEN_VOICE","en-US-JennyNeural")
RATE=os.getenv("TOONFLOW_KINDERGARTEN_RATE","+8%")
LINES=[
"Welcome to Sunny Steps Kindergarten! Every morning begins with a smile, a friendly hello, and a brand-new adventure.",
"Milo has a big idea. He wants to build the tallest tower. But the best towers are built when friends share their ideas and work together.",
"At the art table, Ava mixes bright colors. Leo paints a sunny garden, while Mia adds flowers, butterflies, and a rainbow.",
"Now it is storytime. Teacher Emma opens a wonderful book. Everyone listens, imagines, and discovers a world inside the pages.",
"After washing their hands, the children enjoy a healthy snack. They remember to take turns, say please, and make sure nobody is left out.",
"A happy day at kindergarten is full of learning, laughter, and kindness. When we help each other, we all grow together!",
]
DURATIONS=[15]*6
def run(args):
    subprocess.run(args,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
async def main():
    PUBLIC.mkdir(exist_ok=True)
    parts=[]
    for i,line in enumerate(LINES):
        mp3=PUBLIC/f"kindergarten-voice-{i+1}.mp3"
        wav=PUBLIC/f"kindergarten-voice-{i+1}.wav"
        await edge_tts.Communicate(line,VOICE,rate=RATE).save(str(mp3))
        run(["ffmpeg","-hide_banner","-loglevel","error","-y","-i",str(mp3),"-ac","2","-ar","44100",str(wav)])
        probe=subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","json",str(wav)],text=True)
        duration=float(json.loads(probe)["format"]["duration"])
        target=DURATIONS[i]
        if duration>target:
            raise RuntimeError(f"Narration segment {i+1} is {duration:.2f}s, longer than its {target}s shot.")
        padded=PUBLIC/f"kindergarten-padded-{i+1}.wav"
        run(["ffmpeg","-hide_banner","-loglevel","error","-y","-i",str(wav),"-af",f"apad=pad_dur={target-duration:.3f},atrim=0:{target}","-ar","44100","-ac","2",str(padded)])
        parts.append(padded)
    manifest=PUBLIC/"kindergarten-concat.txt"
    manifest.write_text("".join(f"file '{p.as_posix()}'\n" for p in parts),encoding="utf-8")
    run(["ffmpeg","-hide_banner","-loglevel","error","-y","-f","concat","-safe","0","-i",str(manifest),"-c:a","libmp3lame","-b:a","160k",str(OUT)])
    print(f"Generated {OUT} with {len(LINES)} English narration segments.")
if __name__=="__main__":
    asyncio.run(main())
