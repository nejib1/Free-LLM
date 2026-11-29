# n8n with free LLM APIs

> Last checked: November 29, 2026. Free tiers change often: the live list is on [free-llm.com](https://free-llm.com).

Use free models in n8n without a paid OpenAI key.

## Setup

1. **Credentials → New → OpenAI**.
2. **API Key**: your router key (or a provider key). **Base URL**: `http://localhost:4000/v1`.
   If n8n runs in Docker and the router on the host, use `http://host.docker.internal:4000/v1` (start the router with `free-llm start --host 0.0.0.0`).
3. In an **AI Agent** or **OpenAI Chat Model** node, pick this credential and type the model name `auto` (or `auto:fast` for quick classification steps).

## Why the router helps here

Workflows that loop over many items burn through one free tier quickly; with the router the load is spread across every key you added.

Start the router first: `npx github:nejib1/Free-LLM` (guided setup, then it runs on port 4000). See the [router guide](../../router/README.md).
