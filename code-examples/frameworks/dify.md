# Dify with free LLM APIs

> Last checked: November 29, 2026. Free tiers change often: the live list is on [free-llm.com](https://free-llm.com).

Use free models in Dify without a paid OpenAI key.

## Setup

1. **Settings → Model Provider** → install **OpenAI-API-compatible**.
2. **Add model**: type *LLM*, model name `auto`, API key = your router key, API endpoint URL = `http://host.docker.internal:4000/v1` (Dify runs in Docker).
3. Set the context length (e.g. 128000) and enable *Function calling* if you use agents. Add a second entry with type *Text Embedding* for knowledge bases.

Start the router first: `npx github:nejib1/Free-LLM` (guided setup, then it runs on port 4000). See the [router guide](../../router/README.md).
