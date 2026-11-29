# Free AI apps: 10 apps that run on free LLM APIs only

> Tested November 29, 2026 on free tiers. Each app is one short file you can read in five minutes, with no paid key anywhere.

| App | What it does | Type |
|:---|:---|:---|
| [📄 Chat with a PDF](chat-with-pdf/) | Upload a PDF, ask questions, get answers that cite the page. Keyword retrieval built in: no embedding model, no vector database. | Streamlit web app |
| [🔎 Web research agent](research-agent/) | Ask a question; it plans searches, reads the pages and writes a sourced answer with [1] [2] citations. | CLI |
| [💬 Telegram chatbot](telegram-bot/) | Your own Telegram bot with per-chat memory, running on free models. | Bot (long polling, no server or domain needed) |
| [🧐 AI code review](code-review/) | Reviews a git diff and reports only real problems (bugs, security, data loss) with a fix for each. | CLI, also for CI |
| [✍️ Commit message writer](commit-message/) | Writes a Conventional Commits message from your staged changes, or drafts one in every `git commit` via a hook. | CLI + git hook |
| [📺 YouTube summarizer](youtube-summary/) | Summarizes a video from its captions, with timestamps, or answers a question about it. No video download. | CLI |
| [🎙️ Voice notes to to-dos](voice-notes/) | Turns a voice memo or meeting recording into a transcript, a summary, key points and a to-do list. | CLI |
| [🌐 Private web chat](web-chat/) | A ChatGPT-style chat page in one Python file: streaming answers, Markdown, history kept in your browser only. | Web app (FastAPI, one file) |
| [📰 Daily news digest](news-digest/) | Reads your RSS feeds and writes a short digest grouped by theme, most important first. | CLI / cron |
| [🧾 Text to JSON](json-extract/) | Turns invoices, emails, CVs or web pages into JSON that matches your schema, validated, with an automatic retry. | CLI, batch to CSV |

## Run any of them in two minutes

1. Start the [Free-LLM Router](../router/README.md): `npx github:nejib1/Free-LLM` (Node 18+), add one or more free keys in its 1-minute setup. It gives you one endpoint, `http://localhost:4000/v1`, that switches provider when one hits its limit.
2. `cd apps/<app> && pip install -r requirements.txt`
3. `export FREE_LLM_BASE_URL=http://localhost:4000/v1 FREE_LLM_API_KEY=fllm-…` and run the command from the app's README.

No router? Every app also works straight on one free provider: set `FREE_LLM_BASE_URL`, `FREE_LLM_API_KEY` and `FREE_LLM_MODEL` to its values (Groq, Gemini, OpenRouter, Cerebras… see the [directory](../README.md)).

Which providers answer today: [free-llm.com/status](https://free-llm.com/status). Same apps in another framework: [framework starters](../code-examples/frameworks/README.md).

Built something on free APIs? Add it here with a pull request: one folder, one README, a `requirements.txt`, no paid key.
