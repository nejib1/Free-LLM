"""Summarize a YouTube video from its captions, on free LLM APIs.

Usage:  python summarize.py https://www.youtube.com/watch?v=VIDEO_ID
        python summarize.py VIDEO_ID --lang fr --ask "What tools does he recommend?"
Env:    FREE_LLM_BASE_URL, FREE_LLM_API_KEY, FREE_LLM_MODEL (auto:long suits long videos)

Works on videos that have captions (manual or auto-generated). No video download.
"""
import argparse
import os
import re

from openai import OpenAI
from youtube_transcript_api import YouTubeTranscriptApi

client = OpenAI(
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
)
MODEL = os.environ.get("FREE_LLM_MODEL", "auto:long")
PART_CHARS = 24_000  # long transcripts are summarized in parts, then merged


def video_id(s: str) -> str:
    m = re.search(r"(?:v=|youtu\.be/|shorts/|embed/|live/)([\w-]{11})", s)
    return m.group(1) if m else s


def transcript(vid: str) -> list[tuple[int, str]]:
    api = YouTubeTranscriptApi()
    try:
        fetched = api.fetch(vid, languages=["en", "fr", "es", "de", "pt", "it", "zh-Hans", "ja", "ko"])
    except Exception:
        fetched = next(iter(api.list(vid))).fetch()  # any language the video has
    return [(int(s.start), s.text.replace("\n", " ")) for s in fetched]


def stamp(sec: int) -> str:
    return f"{sec // 3600}:{sec % 3600 // 60:02d}:{sec % 60:02d}" if sec >= 3600 else f"{sec // 60}:{sec % 60:02d}"


def ask(system: str, user: str) -> str:
    r = client.chat.completions.create(model=MODEL, temperature=0.3,
                                       messages=[{"role": "system", "content": system}, {"role": "user", "content": user}])
    return (r.choices[0].message.content or "").strip()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("video", help="YouTube URL or video id")
    ap.add_argument("--lang", default="English", help="language of the summary (default English)")
    ap.add_argument("--ask", help="answer a question about the video instead of summarizing")
    args = ap.parse_args()

    vid = video_id(args.video)
    lines = transcript(vid)
    text = " ".join(f"[{stamp(t)}] {s}" for t, s in lines)
    parts = [text[i : i + PART_CHARS] for i in range(0, len(text), PART_CHARS)]

    task = (f"Answer this question about the video: {args.ask}" if args.ask else
            "Summarize the video: a 2-sentence overview, then the key points as bullets with their [m:ss] timestamps, "
            "then any tools, numbers or recommendations mentioned.")
    system = f"You work from a video transcript with [m:ss] timestamps. Write in {args.lang}. Do not invent content."

    if len(parts) == 1:
        print(ask(system, f"{task}\n\nTranscript:\n{text}"))
        return
    notes = [ask(system, f"Take detailed notes (keep timestamps) of this part {i}/{len(parts)}:\n{p}")
             for i, p in enumerate(parts, start=1)]
    print(ask(system, f"{task}\n\nNotes from the whole video, in order:\n\n" + "\n\n".join(notes)))
    print(f"\nhttps://www.youtube.com/watch?v={vid}")


if __name__ == "__main__":
    main()
