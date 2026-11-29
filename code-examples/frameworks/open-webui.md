# Open WebUI with free LLM APIs

> Last checked: November 29, 2026. Free tiers change often: the live list is on [free-llm.com](https://free-llm.com).

Use free models in Open WebUI without a paid OpenAI key.

## Setup

**Option A, OpenAI connection:** Admin Panel → Settings → Connections → OpenAI API → add `http://host.docker.internal:4000/v1` with your router key. Or start the container with
`-e OPENAI_API_BASE_URL=http://host.docker.internal:4000/v1 -e OPENAI_API_KEY=fllm-...`

**Option B, Ollama connection:** the router also speaks the Ollama API, so `-e OLLAMA_BASE_URL=http://host.docker.internal:4000` makes every free model appear as if it were local.

Pick `auto` in the model list, or any specific free model.

Start the router first: `npx github:nejib1/Free-LLM` (guided setup, then it runs on port 4000). See the [router guide](../../router/README.md).
