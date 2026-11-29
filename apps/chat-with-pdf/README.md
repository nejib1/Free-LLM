# 📄 Chat with a PDF

Upload a PDF, ask questions, get answers that cite the page. Keyword retrieval built in: no embedding model, no vector database.

**Type:** Streamlit web app · **Cost:** $0, free models only · **Tested:** November 29, 2026

## Run it

```bash
pip install -r requirements.txt
export FREE_LLM_BASE_URL=http://localhost:4000/v1   # Free-LLM Router, or a free provider
export FREE_LLM_API_KEY=fllm-...
streamlit run app.py
```

## Settings

| Variable | Free-LLM Router (recommended) | Or one free provider directly (Groq example) |
|:---|:---|:---|
| `FREE_LLM_BASE_URL` | `http://localhost:4000/v1` | `https://api.groq.com/openai/v1` |
| `FREE_LLM_API_KEY` | your router key (`fllm-…`) | your Groq key ([console.groq.com/keys](https://console.groq.com/keys), no card) |
| `FREE_LLM_MODEL` | `auto` | `openai/gpt-oss-120b` |

The [Free-LLM Router](../../router/README.md) (`npx github:nejib1/Free-LLM`) rotates between all your free keys: when one provider hits its daily limit, the next one answers. Straight on one provider, you will see `429 rate limit` sooner. Any OpenAI-compatible provider from the [directory](../../README.md) works.

## Good to know

- Answers cite pages like (p. 3) and show the excerpts used
- Scanned PDFs: run `ocrmypdf in.pdf out.pdf` first
- Nothing is stored: the file stays in your browser session

MIT licence, like the rest of this repository. Improvements welcome: open a pull request.
