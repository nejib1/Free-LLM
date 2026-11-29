# 🎙️ Voice notes to to-dos

Turns a voice memo or meeting recording into a transcript, a summary, key points and a to-do list.

**Type:** CLI · **Cost:** $0, free models only · **Tested:** November 29, 2026

## Run it

```bash
pip install -r requirements.txt
export FREE_LLM_BASE_URL=http://localhost:4000/v1   # Free-LLM Router, or a free provider
export FREE_LLM_API_KEY=fllm-...
export GROQ_API_KEY=gsk_...   # free, for Whisper
python voice_notes.py memo.m4a
```

## Settings

| Variable | Free-LLM Router (recommended) | Or one free provider directly (Groq example) |
|:---|:---|:---|
| `FREE_LLM_BASE_URL` | `http://localhost:4000/v1` | `https://api.groq.com/openai/v1` |
| `FREE_LLM_API_KEY` | your router key (`fllm-…`) | your Groq key ([console.groq.com/keys](https://console.groq.com/keys), no card) |
| `FREE_LLM_MODEL` | `auto` | `openai/gpt-oss-120b` |

The [Free-LLM Router](../../router/README.md) (`npx github:nejib1/Free-LLM`) rotates between all your free keys: when one provider hits its daily limit, the next one answers. Straight on one provider, you will see `429 rate limit` sooner. Any OpenAI-compatible provider from the [directory](../../README.md) works.

## Good to know

- Transcription uses Groq's free Whisper (`GROQ_API_KEY`, no card): up to 25 MB per file
- `--lang fr` forces the spoken language; `--out notes.md` saves the result
- Longer recordings: split with ffmpeg (command at the top of the script)

MIT licence, like the rest of this repository. Improvements welcome: open a pull request.
