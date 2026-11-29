"""Voice memo → transcript + clean notes + to-dos, free (Groq Whisper + any free chat model).

Usage:  python voice_notes.py memo.m4a
        python voice_notes.py meeting.mp3 --lang fr --out notes.md
Env:    GROQ_API_KEY (free at console.groq.com/keys, no card) for the transcription,
        FREE_LLM_BASE_URL, FREE_LLM_API_KEY, FREE_LLM_MODEL for the notes.

Files up to 25 MB on Groq's free tier (≈ 1 h of compressed audio). Longer?
Split first:  ffmpeg -i long.mp3 -f segment -segment_time 1800 -c copy part%02d.mp3
"""
import argparse
import os
import sys

from openai import OpenAI

groq = OpenAI(base_url="https://api.groq.com/openai/v1", api_key=os.environ.get("GROQ_API_KEY", "missing-key"))
llm = OpenAI(
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
)
MODEL = os.environ.get("FREE_LLM_MODEL", "auto")
WHISPER = os.environ.get("WHISPER_MODEL", "whisper-large-v3-turbo")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("audio", help="mp3, m4a, wav, ogg, webm, flac…")
    ap.add_argument("--lang", help="spoken language code (en, fr…); auto-detected if omitted")
    ap.add_argument("--out", help="write the result to this Markdown file")
    args = ap.parse_args()

    if os.path.getsize(args.audio) > 25 * 1024 * 1024:
        sys.exit("File over 25 MB: split it first (see the top of this script).")

    print("🎙️  Transcribing…", file=sys.stderr)
    with open(args.audio, "rb") as f:
        text = groq.audio.transcriptions.create(
            model=WHISPER, file=f, response_format="text", **({"language": args.lang} if args.lang else {})
        )
    text = text if isinstance(text, str) else text.text

    print("📝 Writing notes…", file=sys.stderr)
    r = llm.chat.completions.create(
        model=MODEL, temperature=0.2,
        messages=[
            {"role": "system", "content": "You turn a raw voice transcript into notes, in the transcript's language. "
             "Sections: ## Summary (3 sentences), ## Key points (bullets), ## To-do (checkbox list '- [ ]', "
             "with who/when if said; 'None' if there are none). Do not invent anything."},
            {"role": "user", "content": text},
        ],
    )
    notes = (r.choices[0].message.content or "").strip()
    result = f"{notes}\n\n<details><summary>Full transcript</summary>\n\n{text.strip()}\n\n</details>\n"
    print(result)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(result)


if __name__ == "__main__":
    main()
