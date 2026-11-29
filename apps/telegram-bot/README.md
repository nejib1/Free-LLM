# 💬 Telegram chatbot

Your own Telegram bot with per-chat memory, running on free models.

**Type:** Bot (long polling, no server or domain needed) · **Cost:** $0, free models only · **Tested:** November 29, 2026

## Run it

```bash
pip install -r requirements.txt
export FREE_LLM_BASE_URL=http://localhost:4000/v1   # Free-LLM Router, or a free provider
export FREE_LLM_API_KEY=fllm-...
TELEGRAM_BOT_TOKEN=123:abc python bot.py
```

## Settings

| Variable | Free-LLM Router (recommended) | Or one free provider directly (Groq example) |
|:---|:---|:---|
| `FREE_LLM_BASE_URL` | `http://localhost:4000/v1` | `https://api.groq.com/openai/v1` |
| `FREE_LLM_API_KEY` | your router key (`fllm-…`) | your Groq key ([console.groq.com/keys](https://console.groq.com/keys), no card) |
| `FREE_LLM_MODEL` | `auto` | `openai/gpt-oss-120b` |

The [Free-LLM Router](../../router/README.md) (`npx github:nejib1/Free-LLM`) rotates between all your free keys: when one provider hits its daily limit, the next one answers. Straight on one provider, you will see `429 rate limit` sooner. Any OpenAI-compatible provider from the [directory](../../README.md) works.

## Good to know

- Get a token from [@BotFather](https://t.me/BotFather) (`/newbot`)
- `BOT_ALLOWED_USERS=12345,67890` limits who can use it (protects your free quota)
- `BOT_SYSTEM_PROMPT` sets its personality; `/reset` clears the memory

MIT licence, like the rest of this repository. Improvements welcome: open a pull request.
