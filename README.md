<h1 align="center">Free-LLM — Every Free LLM API in One Place</h1>
<!--STATS:START-->
  <p align="center"><strong>610+ free LLM models from 98 free API providers</strong> — find, compare &amp; configure free models in seconds, plus 9 local/self-hosted tools for unlimited private use.</p>
<!--STATS:END-->

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><strong>🌐 Live directory: free-llm.com</strong></a> ·
  <a href="https://free-llm.com/models" target="_blank" rel="noopener">Free models</a> ·
  <a href="https://free-llm.com/new-free-models" target="_blank" rel="noopener">New this month</a> ·
  <a href="https://free-llm.com/router" target="_blank" rel="noopener">⚡ Router</a> ·
  <a href="https://free-llm.com/integrations" target="_blank" rel="noopener">Integrations</a> ·
  <a href="https://free-llm.com/guides" target="_blank" rel="noopener">Guides</a> ·
  <a href="https://free-llm.com/changelog" target="_blank" rel="noopener">Changelog</a> ·
  <a href="https://free-llm.com/submit" target="_blank" rel="noopener">Submit a provider</a>
</p>

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img alt="Website" src="https://img.shields.io/badge/Website-free--llm.com-blue?style=for-the-badge" /></a>
  <a href="https://github.com/nejib1/Free-LLM/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/nejib1/Free-LLM?style=for-the-badge&color=f5b301" /></a>
  <a href="https://github.com/nejib1/Free-LLM/commits/main"><img alt="Data updated" src="https://img.shields.io/github/last-commit/nejib1/Free-LLM?style=for-the-badge&label=data%20updated&color=2ea44f" /></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" /></a>
</p>

<p align="center">
  🌐 <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-home.webp" width="900" alt="free-llm.com: every free LLM API with limits, card status and a daily live check"></a>
</p>

Free LLM APIs come and go every week: a model is retired, a free tier starts asking for a card, a trial quietly ends. This repository tracks all of it. Every table below is **rebuilt every night from the [free-llm.com](https://free-llm.com) database**, where each provider is checked against its own pricing page, docs or public model list. What you read here is what works today.

- 🔎 **Find**: which providers give free access, to which models, with what limits
- 💳 **Know the catch**: every entry says whether you need a card, a phone number, an email, or nothing at all
- ⚡ **Use it**: base URLs, ready-to-run code for each provider, and setups for Claude Code, Codex, Cursor and OpenCode
- 🔁 **Never hit a wall**: the [Free-LLM Router](#-free-llm-router-many-small-free-plans-one-big-one) stacks all your free keys behind one address
- 🤖 **Plug it into your stack**: [starters for 15 frameworks](code-examples/frameworks/) (LangChain, CrewAI, Vercel AI SDK, n8n…), an [Agent Skill](skills/free-llm-apis/SKILL.md) for Claude and other agents, and the [whole dataset as JSON](data/providers.json)
- 🧩 **Build on it**: [10 free AI apps](apps/), one short file each (chat with a PDF, web research agent, Telegram bot, code review, YouTube summarizer, voice notes…)
- 📡 **Check it works today**: every provider is tested daily, see [STATUS.md](STATUS.md) or [free-llm.com/status](https://free-llm.com/status)

> ⭐ **If this list saves you time, star the repo.** It is how other developers find it, and it keeps the list maintained.

<details>
<summary><strong>Contents</strong></summary>

- [🚀 Start here: the best free picks right now](#-start-here-the-best-free-picks-right-now)
- [🧠 Free models available from the most providers](#-free-models-available-from-the-most-providers)
- [📰 What changed recently](#-what-changed-recently)
- [⚡ Free-LLM Router: many small free plans, one big one](#-free-llm-router-many-small-free-plans-one-big-one)
- [Quick start: first request in 30 seconds](#quick-start-first-request-in-30-seconds)
- [Coding assistants on free models](#coding-assistants-on-free-models)
- [Provider directory](#provider-directory)
- [Quick reference: base URLs and API keys](#quick-reference-base-urls-and-api-keys)
- [How this list stays accurate](#how-this-list-stays-accurate)
- [FAQ](#faq)
- [Guides](#guides)
- [Code examples](#code-examples)
- [🤖 For AI agents and apps: Agent Skill and JSON feed](#-for-ai-agents-and-apps-agent-skill-and-json-feed)
- [Contributing](#contributing)
- [🙌 Contributors](#-contributors)
- [Links and support](#links-and-support)

</details>

---

## 🚀 Start here: the best free picks right now

Not sure where to begin? One good option for each common need. The rows come from live data: if a provider stops being free, the next best one takes its place on the next nightly sync.

<!--TOPPICKS:START-->
| If you want… | Use | Free limits | Free models |
|:---|:---|:---|:---|
| Best all-rounder (long context, images) | **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 No card</sub> | ⏱️ Varies by model (per-model limits are now shown only inside AI Studio)<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 H…<br><sub>[details →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite |
| Fastest responses | **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 No card</sub> | ⏱️ 10 RPM on chat models and Whisper; 8K TPM on most chat models<br>📅 100 requests/day and 200K tokens/day per gpt-oss / Qwen model | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
| Many free models behind one key | **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 No card</sub> | ⏱️ 20 requests/minute<br>📅 50 requests/day (up to 1000 with $10 topup) | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3 |
| Large open models (GLM, Kimi, Nemotron) | **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 Phone check</sub> | ⏱️ ~40 RPM (varies per model, not published) | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro |
| Try it with no account at all | **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 No card</sub> | ⏱️ 200 requests/hour per IP on free models (anonymous use allowed)<br>📅 Default free models only | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B |
| Claude Code (native Anthropic endpoint) | **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ Email sign-up</sub> | ⏱️ ~1 request/second (Flash models)<br>📅 ~1,000 requests/day (Flash tier) | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| Text, image and speech models in one free plan | **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 No card</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 o…<br>📅 10,000 neurons/day<br><sub>[details →](https://free-llm.com/provider/cloudflare-workers-ai)</sub> | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| Hosted in the EU | **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ Email sign-up</sub> | ⏱️ 2 RPM per IP per model (anonymous, free); 400 RPM with a key (pay-as-…<br><sub>[details →](https://free-llm.com/provider/ovh-ai)</sub> | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| Unlimited and private (runs on your computer) | **[Ollama](https://free-llm.com/provider/ollama)**<br><sub>🟢 No card</sub> | No limits: your hardware is the limit | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
<!--TOPPICKS:END-->

**Sign-up legend:** 🟢 no card · ✉️ email sign-up · 📱 phone verification · 💳 card required (usually not charged)

---

## 🧠 Free models available from the most providers

The same open model is often free at several providers. If one of them rate-limits you or drops the model, switch to another with the same model ID family. 🟢 = no card needed there.

<!--TOPMODELS:START-->
| Model | Free on | Where to start | Context |
|:---|:---|:---|:---|
| **[GLM 5.3 Flash](https://free-llm.com/free-models/glm-5.3-flash)** | 18 providers | [OrcaRouter](https://free-llm.com/provider/orcarouter) 🟢 · [Pollinations.ai](https://free-llm.com/provider/pollinations-ai) 🟢 · [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)<br><sub>[all 18 →](https://free-llm.com/free-models/glm-5.3-flash)</sub> | 1M |
| **[DeepSeek V4.1 Flash](https://free-llm.com/free-models/deepseek-v4.1-flash)** | 16 providers | [Vaaya](https://free-llm.com/provider/vaaya) 🟢 · [dl.new](https://free-llm.com/provider/dl-new) 🟢 · [AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)<br><sub>[all 16 →](https://free-llm.com/free-models/deepseek-v4.1-flash)</sub> | 1M |
| **[GPT-OSS 120B](https://free-llm.com/free-models/gpt-oss-120b)** | 16 providers | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [Vaaya](https://free-llm.com/provider/vaaya) 🟢<br><sub>[all 16 →](https://free-llm.com/free-models/gpt-oss-120b)</sub> | 131K |
| **[Gemma 4 26B A4B IT](https://free-llm.com/free-models/gemma-4-26b)** | 14 providers | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Google AI Studio](https://free-llm.com/provider/google-ai-studio) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢<br><sub>[all 14 →](https://free-llm.com/free-models/gemma-4-26b)</sub> | 262K |
| **[GLM 5.3](https://free-llm.com/free-models/glm-5.3)** | 13 providers | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [SenseNova (SenseTime)](https://free-llm.com/provider/sensenova) · [Heli](https://free-llm.com/provider/heli)<br><sub>[all 13 →](https://free-llm.com/free-models/glm-5.3)</sub> | 1.05M |
| **[Gemma 4 31B IT](https://free-llm.com/free-models/gemma-4-31b)** | 13 providers | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Google AI Studio](https://free-llm.com/provider/google-ai-studio) 🟢 · [Requesty](https://free-llm.com/provider/requesty) 🟢<br><sub>[all 13 →](https://free-llm.com/free-models/gemma-4-31b)</sub> | 262K |
| **[Qwen3.8 27B](https://free-llm.com/free-models/qwen3.8-27b)** | 12 providers | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)<br><sub>[all 12 →](https://free-llm.com/free-models/qwen3.8-27b)</sub> | 131K |
| **[DeepSeek V4.1 Flash 1214](https://free-llm.com/free-models/deepseek-v4.1-flash-1214)** | 9 providers | [OrcaRouter](https://free-llm.com/provider/orcarouter) 🟢 · [AI API](https://free-llm.com/provider/ai-api) 🟢 · [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)<br><sub>[all 9 →](https://free-llm.com/free-models/deepseek-v4.1-flash-1214)</sub> | 1M |
| **[GLM 4.7 Flash](https://free-llm.com/free-models/glm-4.7-flash)** | 9 providers | [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [AI API](https://free-llm.com/provider/ai-api) 🟢 · [Z.AI (GLM)](https://free-llm.com/provider/z-ai)<br><sub>[all 9 →](https://free-llm.com/free-models/glm-4.7-flash)</sub> | 131K |
| **[GPT-OSS 20B](https://free-llm.com/free-models/gpt-oss-20b)** | 7 providers | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [Vaaya](https://free-llm.com/provider/vaaya) 🟢<br><sub>[all 7 →](https://free-llm.com/free-models/gpt-oss-20b)</sub> | 131K |
| **[Kimi K3.1 Pro](https://free-llm.com/free-models/kimi-k3.1-pro)** | 7 providers | [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim) · [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs) · [ModelScope](https://free-llm.com/provider/modelscope)<br><sub>[all 7 →](https://free-llm.com/free-models/kimi-k3.1-pro)</sub> | 1M |
| **[Nemotron 3.5 Super VL](https://free-llm.com/free-models/nemotron-3.5-super-vl)** | 7 providers | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway) 🟢 · [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)<br><sub>[all 7 →](https://free-llm.com/free-models/nemotron-3.5-super-vl)</sub> | 1M |
<!--TOPMODELS:END-->

**→ All free models, searchable by name, context and vision: [free-llm.com/models](https://free-llm.com/models)**

---

## 📰 What changed recently

<!--WHATSNEW:START-->
- `2027-01-01` ⛔ **[DropRouter](https://free-llm.com/provider/droprouter)** — free tier ended
- `2027-01-01` ⛔ **[Runcrate](https://free-llm.com/provider/runcrate)** — free tier ended
- `2027-01-01` 🆕 **[AI API](https://free-llm.com/provider/ai-api)** — new free provider
- `2027-01-01` 🆕 **[UncensoredAI](https://free-llm.com/provider/uncensoredai)** — new free provider
- `2027-01-01` 🆕 **[OpenCSG](https://free-llm.com/provider/opencsg)** — new free provider
- `2027-01-01` 🆕 **[Adaption](https://free-llm.com/provider/adaption-labs)** — new free provider
- `2027-01-01` 🆕 **[TokenRouter](https://free-llm.com/provider/tokenrouter)** — new free provider
- `2026-12-31` ⛔ **[SuperToken](https://free-llm.com/provider/supertoken)** — free tier ended
- `2026-12-31` ⛔ **[Inferaft](https://free-llm.com/provider/inferaft)** — free tier ended
- `2026-12-31` 🆕 **[Reflection AI](https://free-llm.com/provider/reflection-ai)** — new free provider
- `2026-12-31` 🆕 **[LG EXAONE](https://free-llm.com/provider/lg-exaone)** — new free provider
- `2026-12-31` 🆕 **[NexRoute](https://free-llm.com/provider/nexroute)** — new free provider

**→ Full history: [FREE-TIER-CHANGELOG.md](FREE-TIER-CHANGELOG.md) · [free-llm.com/changelog](https://free-llm.com/changelog) · [RSS](https://free-llm.com/changelog-feed)**
<!--WHATSNEW:END-->

---

## ⚡ Free-LLM Router: many small free plans, one big one

Every provider above gives a *small* free plan, each with its own key and limits. The router stacks them: your app or coding agent talks to **one** OpenAI- and Anthropic-compatible address on your computer, and every request goes to a free model that is up right now. When one provider is busy or out of quota, the next one answers.

```bash
irm https://free-llm.com/install.ps1 | iex        # Windows (PowerShell)
curl -fsSL https://free-llm.com/install.sh | sh    # macOS / Linux
# no Node.js to set up, no admin rights; with Node.js 18+: npm install -g github:nejib1/Free-LLM
free-llm                                # guided setup, then open http://localhost:4000
free-llm setup claude                   # Claude Code on free models (also: codex, opencode, aider)
```

<p align="center"><a href="router/README.md"><img src="router/docs/dashboard.png" width="760" alt="Free-LLM Router dashboard"></a></p>

- **Nothing to sign up for to try it**: no account, no credit card, and while a provider answers without an account (shown on [free-llm.com/router](https://free-llm.com/router)) it works with no API key at all. Free keys only make it faster.
- **One address, every free key**: OpenAI, Anthropic Messages, Codex Responses, Ollama and MCP APIs
- **Self-updating**: the provider list follows free-llm.com the same day, so dead offers drop out on their own
- **Local and private**: runs on your machine, keys are stored encrypted and only ever sent to their own provider, no account, no telemetry, zero dependencies

**→ [How it works](router/README.md)** · [free-llm.com/router](https://free-llm.com/router) · [Release notes](CHANGELOG.md)

---

## Quick start: first request in 30 seconds

Most providers expose an **OpenAI-compatible endpoint**, so any SDK or tool that takes a base URL and an API key works: swap those two values and keep your code. The example uses Groq (no card, 10 requests a minute and 100 a day per model); [get a key](https://console.groq.com/keys) first.

<details open>
<summary><strong>Python</strong></summary>

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://api.groq.com/openai/v1",
    api_key="YOUR_GROQ_API_KEY",
)

reply = client.chat.completions.create(
    model="openai/gpt-oss-120b",
    messages=[{"role": "user", "content": "Explain rate limits in one sentence."}],
)
print(reply.choices[0].message.content)
```
</details>

<details>
<summary><strong>JavaScript / TypeScript</strong></summary>

```js
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.groq.com/openai/v1",
  apiKey: process.env.GROQ_API_KEY,
});

const reply = await client.chat.completions.create({
  model: "openai/gpt-oss-120b",
  messages: [{ role: "user", content: "Explain rate limits in one sentence." }],
});
console.log(reply.choices[0].message.content);
```
</details>

<details>
<summary><strong>curl</strong></summary>

```bash
curl https://api.groq.com/openai/v1/chat/completions \
  -H "Authorization: Bearer $GROQ_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "openai/gpt-oss-120b", "messages": [{"role": "user", "content": "Hello!"}]}'
```
</details>

**Switching provider** = change `base_url`, the key and the model ID. All three are in the [Quick reference](#quick-reference-base-urls-and-api-keys) and on each provider's page. When you get an HTTP `429`, you hit the free limit: wait for the window to reset, or fall back to another provider ([guide](https://free-llm.com/guides/free-llm-fallback-system)), or let the [router](#-free-llm-router-many-small-free-plans-one-big-one) do it for you.

---

## Coding assistants on free models

| Tool | How | Guide |
|:---|:---|:---|
| **Claude Code** | Needs the Anthropic Messages API: use a provider with a native Anthropic endpoint (OpenRouter, Z.AI, FreeInference, local Ollama), a LiteLLM proxy, or `free-llm setup claude` | [`claude-code.md`](code-examples/claude-code.md) |
| **Codex CLI** | Add a provider to `~/.codex/config.toml` with `wire_api = "chat"` | [`codex.md`](code-examples/codex.md) |
| **Cursor** | Settings → Models → override the OpenAI base URL, add the model ID | [`cursor.md`](code-examples/cursor.md) |
| **OpenCode** | `/connect`, or an environment variable per provider | [`opencode.md`](code-examples/opencode.md) |

Agent sessions send many requests in a row, so a 20–30 requests/minute plan throttles quickly. Pick a fast provider (Groq, NVIDIA NIM), spread the load with the router, or run a local model.

---

## Provider directory

Three kinds of free access, kept apart because they behave very differently over time. Each provider name links to its page on free-llm.com, with every free model, the exact limits, setup steps and community notes.

Prefer to search, filter and sort? The [live directory](https://free-llm.com) shows the same data as cards or as a table, with a daily live check of every provider:

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-directory.webp" width="900" alt="free-llm.com provider table: sign-up, top model, free limits and live check"></a>
</p>

### ⚡ Permanent free tiers

Ongoing free access with rate limits; nothing runs out, the quota resets.

<!--TABLE:PERMANENT:START-->
| Provider · sign-up | Free limits | Key models |
|:---|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 No card</sub> | ⏱️ Varies by model (per-model limits are now shown only inside AI Studio)<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 Hydrogen, Gemini 3.x Flash…<br>🗓️ Free of charge<br><sub>[details →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite, Gemini 3.5 Flash-Lite |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 No card</sub> | ⏱️ 10 RPM on chat models and Whisper; 8K TPM on most chat models<br>📅 100 requests/day and 200K tokens/day per gpt-oss / Qwen model<br>🗓️ Free Forever | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B, Whisper Large v3 |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 Phone check</sub> | ⏱️ ~40 RPM (varies per model, not published) | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro, Nemotron 3 Nano Omni 30B (reasoning) |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 No card</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 on embeddings<br>📅 10,000 neurons/day<br>🗓️ ~300,000 neurons/month | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GLM 4.7 Flash |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 No card</sub> | ⏱️ 20 requests/minute<br>📅 1,000 API calls/month (trial key)<br>🗓️ 1,000 API calls/month (trial key, non-commercial) | Command A (111B), Command A Vision, Command A Reasoning, Command R+ (08-2024) |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ Email sign-up</sub> | ⏱️ ~1 request/second (Flash models)<br>📅 ~1,000 requests/day (Flash tier)<br>🗓️ Free tier ongoing, subject to change | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 No card</sub> | ⏱️ 200 requests/hour per IP on free models (anonymous use allowed)<br>📅 Default free models only<br>🗓️ Free plan, no expiry | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B, Particle-1 |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ Email sign-up</sub> | ⏱️ 2 RPM per IP per model (anonymous, free); 400 RPM with a key (pay-as-you-go)<br>🗓️ No monthly cap on anonymous access | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GPT OSS 20B |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 Phone check</sub> | ⏱️ Concurrency limited dynamically according to platform load<br>📅 200 Magicubes per day at login, +50 with a linked Alibaba Cloud account; about 0.5, 1 or 2 per…<br>🗓️ Free, no billing<br><sub>[details →](https://free-llm.com/provider/modelscope)</sub> | DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash, DeepSeek V4.1 Flash (1214), Qwen3.8 27B |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ Email sign-up</sub> | ⏱️ Not published ("generous quota"; HTTP 429 when rate-limited)<br>📅 No published daily cap | DeepSeek V4 Flash, Qwen3.6 35B A3B, BGE-M3 (embeddings) |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 Phone check</sub> | ⏱️ Fixed limits on free models, shown in the console after login<br>📅 Not published on the public site<br>🗓️ Free models available after identity verification | Qwen3.5 4B, GLM-Z1 9B, Qwen2.5 7B Instruct, GLM-4 9B 0414 |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 Phone check</sub> | ⏱️ Low concurrency on free Flash models (GLM-4.7-Flash reported at 1 concurrent request) | GLM-4.7-Flash, GLM-4.5-Flash, GLM-4-Flash-250414, GLM-4.6V-Flash (vision) |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 No card</sub> | ⏱️ API key required (anonymous access removed); no card<br>📅 Free usage paid from Quest Pollen earned in the dashboard<br>🗓️ Free usage is paid from Quest Pollen earned in the dashboard | GLM 5.3 Flash, GPT-OSS 20B, DeepSeek V4.1 Flash 1017, Kimi K2.6 |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 No card</sub> | ⏱️ 30 requests per minute<br>📅 200,000 tokens per day, shared across free models<br>🗓️ No separate monthly limit stated | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 26B, GPT-OSS 20B |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 No card</sub> | ⏱️ Queue-based; anonymous requests have the lowest priority, registered users earn kudos for prio…<br>📅 No fixed cap (volunteer capacity)<br><sub>[details →](https://free-llm.com/provider/ai-horde)</sub> | Qwen3.8 Flash Next, L3 8B Stheno v3.2, Llama 3.2 3B Instruct |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 No card</sub> | ⏱️ 30 requests/min and 4 concurrent requests per key (provider-stated) | Qwen3 14B, Qwen3 32B FP8, Qwen2.5 14B Instruct |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 No card</sub> | ⏱️ 30 RPM<br>📅 500 requests/day (about 100/day for accounts created from 2 Nov 2026)<br>🗓️ Free plan, no card, 2 API keys | plugsky-micro, plugsky-lite |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ Email sign-up</sub> | ⏱️ 5 RPM on :free models<br>📅 200 requests/day<br>🗓️ Starter plan free, shared queue | Gemma 4 26B A4B IT ChimeraX (free), Gemma 4 26B A4B IT Darksoul (free), Gemma 4 26B A4B IT Luminous (free), Gemma 4 26B A4B IT Moonlight (free) |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ Email sign-up</sub> | ⏱️ Baseline rate limits (figures not published) | MiniMax M3, MiniMax M2.5, Nemotron 3 Ultra, Auto router |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ Email sign-up</sub> | ⏱️ 10 requests/minute per user (increase on request: sealion@aisingapore.org) | Qwen SEA-LION v4.5 27B Instruct, Llama SEA-LION v3.5 70B Reasoning, Qwen SEA-LION v5 27B, SEA-Guard (safety) |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ Email sign-up</sub> | ⏱️ About 30 RPM per account (video 2 RPM), per third-party listings | Agnes 3.0 Flash, Agnes Video 2.5 Flash (video), Agnes Image 2.1 Flash (image), Agnes Image 2.5 Flash (image) |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ Email sign-up</sub> | ⏱️ 5 requests/second, 200 RPM (text models); 20 RPM for OCR<br>📅 No daily cap published | Typhoon 2.5 30B A3B Instruct, Typhoon OCR 1.5, Typhoon ASR Realtime (speech to text) |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ Email sign-up</sub> | ⏱️ Not published; can vary by account<br>🗓️ No subscription fee | DeepSeek V4.1 Flash 1214 (free), Nemotron 3 Nano Omni 30B (free) |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ Email sign-up</sub> | ⏱️ 60 requests/min and 5 concurrent requests per end user<br>📅 1,000 requests per end user per UTC day<br>🗓️ $0 managed tier; workspace-level circuit breakers also apply | Kado Standard (DeepSeek-V4.1-Flash-1017) |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ Email sign-up</sub> | ⏱️ Requests and tokens per minute, shown only in the console<br>🗓️ Free for a limited time (30 days' notice promised before fees) | Raon-1 Mini |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ Email sign-up</sub> | ⏱️ Per-organization, per-model RPM/TPM (values shown in console only) | Qwen3.5 4B (free) |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 Phone check</sub> | ⏱️ 120,000 points per rolling 5 hours<br>📅 1,200,000 points per rolling week, plus a separate Flash-Lite pool (60,000 per 5 hours, 600,00…<br><sub>[details →](https://free-llm.com/provider/sensenova)</sub> | SenseNova 6.8 Flash Lite, SenseNova 6.9 Flash, DeepSeek V4.1 Flash (1214), GLM-5.3 |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 Phone check</sub> | ⏱️ Not published on the HTTP doc<br>📅 Not published (Lite is free) | Spark Lite |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 Card required</sub> | 📅 20,000 tokens a day<br>🗓️ Free, no billing | Aion 2.0, Aion 3.0 Mini, Aion 3.5 Mini |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 Card required</sub> | ⏱️ Standard rate limits (figures not published)<br>📅 Free models only (no monthly credit)<br>🗓️ $0 plan for the free models inside Hermes Agent | Upstage Solar Mini 4.5 |
<!--TABLE:PERMANENT:END-->

### 💰 Renewable credits

A free allowance (credits, tokens or neurons) that refills every day or month.

<!--TABLE:RENEWABLE:START-->
| Provider · sign-up | Free limits | Key models |
|:---|:---|:---|
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 No card</sub> | 🎁 50 requests/day (up to 1000 with $10 topup)<br>⏱️ 20 requests/minute | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3, Nemotron 3.5 Super VL |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ Email sign-up</sub> | 🎁 $5/month<br>⏱️ Lower per-model limits than the paid tier (429 on excess) | GPT-OSS 120B, GLM-4.7 Flash, Nemotron 3.5 Lightning (free), Llama 3.3 70B |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 No card</sub> | 🎁 200 requests/day (new orgs) / 1,000/day (paying orgs), shared across free models<br>⏱️ 20 RPM on free models (60 RPM for paying orgs) | Gemma 4 31B IT, Nemotron 3.5 Lightning 30B A3B, Nemotron 3 Nano Omni Reasoning, NVIDIA Nemotron 3 Ultra |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 No card</sub> | 🎁 Daily budget shared by all accounts; when used up, free requests are refused until 00:00 UTC<br>⏱️ 20 requests per minute, 4 concurrent requests per account | gpt-oss-120b, Gemma 4 31B IT, DeepSeek V4.1 Flash 1214, GLM 4.7 Flash |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 No card</sub> | — | MiniMax M3, MiniMax M2.7, DeepSeek Flash, DeepSeek V4 Pro |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 No card</sub> | 🎁 50 text requests, 5 images and 3 videos per day<br>⏱️ Not published for the free tier | Gemma 4 31B IT, Qwen3.5 9B, Trinity Mini |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 No card</sub> | 🎁 Not specified<br>⏱️ Not specified | Inola Decider Mini, Inola Resolver, Inola Cordon Mini |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 No card</sub> | 🎁 20 requests and 10,000 tokens per account (60 requests and 30,000 tokens with Telegram linked)…<br>⏱️ 1 request per second per key, one request at a time<br><sub>[details →](https://free-llm.com/provider/nexroute)</sub> | Granite 4.0 H Micro, BGE Base EN v1.5 |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 No card</sub> | 🎁 50 requests/day without top-up, reset at 00:00 UTC<br>⏱️ 10 RPM without top-up | GLM 5.3 Flash (Free), DeepSeek V4.1 Flash 1214 (Free) |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 No card</sub> | 🎁 No daily limit published<br>⏱️ No per-minute limit published; standard route (providers measured at 60 tok/s or more) | DeepSeek V4.1 Flash |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 No card</sub> | 🎁 200 requests/day per person (3,000/day shared by all users), resets at 00:00 UTC<br>⏱️ 6 requests/minute, 2 concurrent per person | Qwen3 14B |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ Email sign-up</sub> | 🎁 100 requests/day and 1M tokens/day per account (500 RPD on some, e.g. glm-4.7-flash-free, codi…<br>⏱️ 5 RPM per account on most *-free routes<br><sub>[details →](https://free-llm.com/provider/aihubmix)</sub> | Gemma 4 26B A4B IT (free), Gemma 4 31B IT (free), GLM 5.3 (free), GLM 4.7 Flash (free) |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ Email sign-up</sub> | 🎁 100 requests/day per account<br>⏱️ 10 requests/minute per account | Gemma 4 26B A4B, GLM 5.3, Gemma 4 31B, Nemotron 3.5 Super VL |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ Email sign-up</sub> | 🎁 Tier 1: 50-500 free-model requests/day (varies by model)<br>⏱️ Tier 1 (free): 20-200 RPM | GLM 4.7 Flash (needs a $1 deposit), Mistral Small 3.2 24B, L3 8B Stheno v3.2, Manta Pro 1.0 (needs a $1 deposit) |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ Email sign-up</sub> | 🎁 No daily quota published<br>⏱️ Free models: 10 requests/minute, 1 or 2 at a time; not published for the trial credit | DeepSeek V4.1 Flash 1214, Kimi K3.1 Pro, MiniMax M3.1 Flash, Kimi K3.1 Pro Abliterated |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ Email sign-up</sub> | 🎁 Per-model daily allowance (e.g. 200K tokens/day on dated previews)<br>⏱️ Not published; lower allowance in an account's first 24h | DeepSeek V4.1 Flash, Nemotron 3.5 Super VL (free), Qwen3.8 Flash Next, Nemotron 3 Ultra 550B |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ Email sign-up</sub> | 🎁 25 free calls a day in total<br>⏱️ Up to 20 calls/hour per model (each model shows its own limit); one free request at a time | Qwen3.5 0.8B, Qwen3.5 2B, Granite 3.3 2B, EmbeddingGemma 2 270M |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ Email sign-up</sub> | 🎁 Large group 5 requests/day (20 after a top-up); small group 50 requests/day (1,000 after a top…<br>⏱️ Large-model group: 2 RPM; small-model group: 20 RPM<br><sub>[details →](https://free-llm.com/provider/poixe-aipoixe-ai)</sub> | GPT OSS 120B, GPT OSS 20B, GPT-4o mini, GPT-4.1 mini |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ Email sign-up</sub> | 🎁 5M tokens per day (claimed manually in the console); claude-fable-5.2 and glm-5.4 share 1M tok…<br>⏱️ 5 RPM, 5 concurrent requests<br><sub>[details →](https://free-llm.com/provider/aethercomputee)</sub> | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.4, MiMo 2.6 Flash |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ Email sign-up</sub> | 🎁 60 weighted units/day (120 with credit), resets 00:00 UTC<br>⏱️ 10 RPM (20 RPM with any credit), 2 concurrent requests | Nemotron 3.5 Lightning (free), Glyph Cluster (stealth), DeepSeek Flash (free), Qwen3.7 Flash |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ Email sign-up</sub> | 🎁 50 requests/day per account shared across free models, reset 07:00 WIB<br>⏱️ 5 requests/minute (free models) | Gemma 4 26B, GLM 4.7 Flash, SEA-LION 27B |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ Email sign-up</sub> | 🎁 Free allowance, resets on a rolling 7-day period<br>⏱️ 60 requests/min and 1,800/hour per account (100/min, 3,000/hour per IP) | DeepSeek V4.1 Flash, MiMo V2.6 Flash, TH-Rudder |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ Email sign-up</sub> | 🎁 Free-model hourly/daily request and token allowances (values per account, not published)<br>⏱️ Account-specific (read via GET /v1/rate-limit) | Llama 3.1 8B Free, Gemma E4B Free |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ Email sign-up</sub> | 🎁 Not published; higher if you let LG use your data for training<br>⏱️ Not published: each answer gives your limits in its headers | K-EXAONE 2.5 |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ Email sign-up</sub> | 🎁 Resets every day (Flash models only)<br>⏱️ Daily usage allowance (amount not published) | DeepSeek V4.1 Flash |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ Email sign-up</sub> | 🎁 $1 free credits, refreshed every 4 weeks<br>⏱️ 1 concurrent request (open models); 10 requests/second (closed models) | See provider |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 Phone check</sub> | 🎁 Daily cap in points (pts), per account; resets 00:00 UTC+8<br>⏱️ 20 RPM per account, 30 RPM per API key, 120 RPM per IP, 8 concurrent requests per key | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 Phone check</sub> | 🎁 No daily limit published<br>⏱️ Network limits (see docs.gonkabroker.com Limits & Quotas) | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 Phone check</sub> | 🎁 100 free calls/day per user (free experience access token) | GLM 5.3 Flash, DeepSeek V4 Flash 0731 |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 Phone check</sub> | 🎁 1M tokens/day on DeepSeek V4.1 Flash, 4M on other chat models, per organization, reset at 00:0…<br>⏱️ 2.5 to 20 requests/minute depending on the model (2.5 on DeepSeek V4.1 Flash 1214)<br><sub>[details →](https://free-llm.com/provider/munito-ai)</sub> | DeepSeek V4.1 Flash 1214 |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 Card required</sub> | 🎁 See provider<br>⏱️ 120 calls/minute per key for each kind of call; 1 concurrent call on free accounts | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma 4 26B, Qwen3.8 27B |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 Card required</sub> | 🎁 $5 free credits every month (payment method attached)<br>⏱️ Not published for Free plan (most relaxed on flex window) | GLM 5.3 Flash, GLM 5.3, Gemma 4 31B IT, Kimi K3 |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 Card required</sub> | 🎁 300,000 tokens/month + 20 CUH/month<br>⏱️ About 2 requests/second (Lite) | GPT-OSS 120B, Llama 3.3 70B Instruct, Mistral Small 3.1 24B, Granite 4 H Small |
| **[Modal](https://free-llm.com/provider/modal)**<br><sub>💳 Card required</sub> | 🎁 See provider<br>⏱️ No per-token quota; Starter allows up to 10 concurrent GPUs | GPT-OSS 120B, Gemma 4 26B A4B IT, Qwen3.5 9B, Qwen3.6 27B |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 Card required</sub> | 🎁 Daily allowance shown in your account<br>⏱️ Requests and tokens per minute, shown in the headers of each answer | Beam 1.0 |
<!--TABLE:RENEWABLE:END-->

### 🎁 One-time trial credits

Credits you get once at sign-up; when they are spent, it's over. Good for testing a big model before paying.

<!--TABLE:TRIAL:START-->
| Provider · sign-up | Free credit | Key models |
|:---|:---|:---|
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 Card required</sub> | 🎁 $5 after adding a verified payment method (expires after 30 days)<br>⌛ 30 days | GPT OSS 120B, Qwen 3.8 27B, Inkling 2 Small |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 Card required</sub> | 🎁 1M tokens (+60 min audio transcription), all serverless models<br>⌛ One-time | GPT-OSS 120B, DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash (1214), Gemma 4 26B A4B IT |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ Email sign-up</sub> | 🎁 $1 starter credit for new accounts<br>⌛ One-time | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.3, Kimi K3.1 Pro |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ Email sign-up</sub> | 🎁 ~1M tokens per model, 90 days (Singapore region; selected models, list last reduced Dec 23, 20…<br>⌛ One-time per model<br><sub>[details →](https://free-llm.com/provider/qwen-alibaba)</sub> | Qwen3.8 Flash, Qwen3.8 Max, Qwen4 Max, Qwen4 35B A3B |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 No card</sub> | 🎁 Trial credit at sign-up ($30 mentioned by Baseten in November 2026) | GLM 5.3 Flash, GPT OSS 120B, GLM 5.3, DeepSeek V4.1 Flash 1214 |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 No card</sub> | 🎁 10M free tokens per new API key, non-commercial use<br>⌛ One-time, per key | Jina Embeddings v5 Text Small, Jina Embeddings v5 Text Nano, Jina Embeddings v5 Omni Small, Jina Embeddings v3 |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 No card</sub> | — | GLM 5.3 Flash (Uncensored), Gemma 4 26B (Uncensored), GLM 5.3 (Uncensored), DeepSeek V4.1 Flash 1214 (Uncensored) |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 No card</sub> | 🎁 $0.20 at sign-up<br>⌛ 30 days | DeepSeek V4.1 Flash (Uncensored), DeepSeek V4.1 Flash (Uncensored Fast), GLM-5.3 (Uncensored), Kimi K3.1 Pro (Uncensored) |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 No card</sub> | 🎁 5 euros at sign-up<br>⌛ 90 days | GPT-OSS 120B, Gemma 4 31B IT, GLM-5.3, MiniMax M3.1 Flash |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 No card</sub> | 🎁 50 requests and $0.50 of usage a day<br>⌛ 10 days | GPT-OSS 120B, Gemma 4 31B IT, DeepSeek V4 Flash, Qwen3.6 27B |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 No card</sub> | 🎁 $2 at sign-up<br>⌛ 364 days | LFM3 1.7B, LFM3 VL 2B, LFM3 Omni 2B, LFM2.5 24B A2B |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 No card</sub> | 🎁 100 free credits on sign-up (~$1, at $0.01/credit)<br>⌛ One-time, then pay-as-you-go | Gemma 4 26B A4B IT, Qwen3.8 27B, Qwen3.5 0.8B, DiffusionGemma 26B A4B |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 No card</sub> | — | DeepSeek V4.1 Flash 1214 (Abliterated) |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 No card</sub> | 🎁 10M tokens per account, once | Arka 1.3 Max |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 No card</sub> | — | Huihui Qwen3.8 27B Abliterated |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ Email sign-up</sub> | 🎁 5 points at sign-up<br>⌛ 30 days | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ Email sign-up</sub> | 🎁 amount not published<br>⌛ Unused credits do not expire | GLM-5.3 Flash, Gemma 4 26B A4B, Gemma 4 31B, Qwen4 35B A3B |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ Email sign-up</sub> | — | GLM 5.3 Flash, GLM 5.3, DeepSeek V4.1 Flash 1214, Kimi K3 |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ Email sign-up</sub> | 🎁 200M free tokens per current model (voyage-4, code-4, rerank-3); 50M on finance and law<br>⌛ One-time per account per model | Voyage 4 Large, Voyage 4, Voyage 4 Lite, Voyage Multimodal 3.5 |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ Email sign-up</sub> | 🎁 $1 at sign-up | GLM 5.3 Flash, DeepSeek V4.1 Flash, Kimi K3.1 Pro, DeepSeek V4.1 Flash Uncensored |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ Email sign-up</sub> | 🎁 Starting credit, amount not published | GLM 5.3 Flash, GPT OSS 120B, DeepSeek V4.1 Flash, Qwen 3.8 27B |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ Email sign-up</sub> | 🎁 $2 at sign-up | Qwen SEA-LION v5 27B, Gemma SEA-LION v4 27B IT, Apertus v1.5 70B, ALIA 40B Instruct |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ Email sign-up</sub> | 🎁 100M tokens, once per account | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ Email sign-up</sub> | 🎁 30 free API calls, once per account | GPT-4o (via Coze), Gemini 1.5 Pro (via Coze) |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ Email sign-up</sub> | 🎁 Free-tier quota access, no billing account<br>⌛ Up to 90 days for new Google Cloud users | Gemini 3.1 Pro Preview, Gemini 3 Flash Preview |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ Email sign-up</sub> | 🎁 $2 free voucher on signup<br>⌛ One-time | Kimi K2.7 Code |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ Email sign-up</sub> | 🎁 Limited free runs on select models<br>⌛ One-time | See provider |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 Phone check</sub> | 🎁 30-day trial, 1M tokens/day, no card<br>⌛ 30 days | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 31B, GLM-5.3 |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 Phone check</sub> | 🎁 500K tokens per model, once | Doubao Seed 2.1 Pro, Doubao Seed 2.1 Turbo, Doubao Seed Evolving |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 Phone check</sub> | 🎁 1,000 credits, once | Qwen3.6 Plus, LingDT 3.0 Flash |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 Phone check</sub> | 🎁 INR 100 free credits on signup<br>⌛ One-time; credits never expire | Sarvam 105B, Sarvam 105B Conversations |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 Card required</sub> | 🎁 1M free tokens per language model, once per account per model<br>⌛ 90 days after claim (promo page; the docs say 1 year); campaign announced until December 31, 2…<br><sub>[details →](https://free-llm.com/provider/tencent-tokenhub)</sub> | See provider |
<!--TABLE:TRIAL:END-->

### 🖥️ Local and self-hosted: unlimited, private, free forever

Run open models on your own computer: no account, no limits other than your hardware, nothing leaves your machine.

| Tool | Type | Highlights |
|:---|:---|:---|
| [Ollama](https://ollama.com/) | CLI + API | 100+ models, GPU acceleration, OpenAI-compatible endpoint |
| [LM Studio](https://lmstudio.ai/) | Desktop GUI | Any GGUF model, built-in model browser, offline |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | C/C++ engine | Runs any GGUF, minimal dependencies |
| [GPT4All](https://gpt4all.io/) | Desktop app | CPU-only, no GPU required, open source (no release since Feb 2025) |
| [Jan.ai](https://jan.ai/) | Desktop app | Privacy-focused, 100% offline ChatGPT alternative |
| [Off Grid AI Desktop](https://github.com/off-grid-ai/OGAD) | Desktop app | Chat, image generation and file search on local GGUF models, OpenAI-compatible local API, AGPL-3.0 core |
| [KoboldCpp](https://github.com/LostRuins/koboldcpp) | Single executable | Optimized for creative writing, GGUF |
| [llamafile](https://github.com/mozilla-ai/llamafile) | Single executable | Multi-platform, combines llama.cpp + Cosmopolitan Libc |
| [Text Generation WebUI](https://github.com/oobabooga/textgen) | Gradio UI | Highly customizable, advanced local experimentation |
| [Rapid-MLX](https://github.com/raullenchai/Rapid-MLX) | CLI + API | Apple Silicon Macs only (MLX), OpenAI- and Anthropic-compatible endpoint, Apache-2.0; sends anonymous usage stats unless started with `--no-telemetry` |
| [BentoML](https://github.com/bentoml/BentoML) | Inference platform | Deploy any AI/ML model anywhere, production-grade |

---

## Quick reference: base URLs and API keys

Every hosted provider that is free today, with the base URL to paste into an OpenAI-compatible client and a direct link to create a key. Easiest sign-ups first.

<!--TABLE:QUICKREF:START-->
| Provider · sign-up · API key | OpenAI-compatible base URL |
|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://aistudio.google.com/)</sub> | `https://generativelanguage.googleapis.com/v1beta/openai` |
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://openrouter.ai/)</sub> | `https://openrouter.ai/api/v1` |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://console.groq.com/)</sub> | `https://api.groq.com/openai/v1` |
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 Card required · [🔑&nbsp;Get&nbsp;key](https://cerebras.ai/inference)</sub> | `https://api.cerebras.ai/v1` |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://build.nvidia.com/explore/discover)</sub> | `https://integrate.api.nvidia.com/v1` |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://dash.cloudflare.com/)</sub> | `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1` |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://cohere.com/)</sub> | `https://api.cohere.ai/compatibility/v1` |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://z.ai/)</sub> | `https://api.z.ai/api/paas/v4` |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://kilo.ai/gateway)</sub> | `https://ai-gateway.kilo.ai/api/v1` |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 Card required · [🔑&nbsp;Get&nbsp;key](https://console.scaleway.com/generative-api/models)</sub> | `https://api.scaleway.ai/v1` |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://endpoints.ai.cloud.ovh.net/)</sub> | `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1` |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://vercel.com/ai-gateway)</sub> | `https://ai-gateway.vercel.sh/v1` |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://fireworks.ai/)</sub> | `https://api.fireworks.ai/inference/v1` |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://bailian.console.alibabacloud.com/)</sub> | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://modelscope.cn)</sub> | `https://api-inference.modelscope.cn/v1` |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://requesty.ai/)</sub> | `https://router.requesty.ai/v1` |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://freeinference.org)</sub> | `https://freeinference.org/v1` |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://www.siliconflow.cn/pricing)</sub> | `https://api.siliconflow.cn/v1` |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://docs.bigmodel.cn/cn/guide/start/model-overview)</sub> | `https://open.bigmodel.cn/api/paas/v4` |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://aiapi.network/)</sub> | `https://aiapi.network/v1` |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://www.baseten.co/)</sub> | `https://inference.baseten.co/v1` |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://pages.edgeone.ai/use-cases/free-llm-api)</sub> | `https://ai-gateway.edgeone.link/v1` |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://jina.ai/embeddings/)</sub> | `https://api.jina.ai/v1` |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://uncensoredai.click/)</sub> | `https://api.uncensoredai.click/v1` |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://bf16.ai/)</sub> | `https://api.bf16.ai/v1` |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://infercom.ai)</sub> | `https://api.infercom.ai/v1` |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://pollinations.ai)</sub> | `https://gen.pollinations.ai/v1` |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://vaaya.ai/free-llm-api)</sub> | `https://vaaya.ai/api/llm/v1` |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://inferbase.ai)</sub> | `https://api.inferbase.ai/v1` |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://www.liquid.ai/api)</sub> | `https://api.liquid.ai/openai/v1` |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://docs.vlm.run/gateway/rate-limits)</sub> | `https://gateway.vlm.run/v1/openai` |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://aihorde.net)</sub> | `https://oai.aihorde.net/v1` |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://clod.io)</sub> | `https://api.clod.io/v1` |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://flopmesh.com/broker)</sub> | `https://api.flopmesh.com/v1` |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://inola.ai/)</sub> | `https://api.inola.ai/v1` |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://nexroute.run/)</sub> | `https://nexroute.run/v1` |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://www.orcarouter.ai/)</sub> | `https://api.orcarouter.ai/v1` |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://plugsky.com/)</sub> | `https://api.plugsky.com/v1` |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://antirefusal.com/en/)</sub> | `https://api.antirefusal.com/v1` |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://arka.builditomi.com/)</sub> | `https://api.builditomi.com/v1` |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://dl.new/)</sub> | `https://api.dl.new/v1` |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://api.tensornet.app/)</sub> | `https://api.tensornet.app/v1` |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 No card · [🔑&nbsp;Get&nbsp;key](https://platform.trueopen.ai/)</sub> | `https://llm.trueopen.ai/v1` |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://aihubmix.com)</sub> | `https://aihubmix.com/v1` |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://getheli.ru/)</sub> | `https://getheli.ru/v1` |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://docs.meganova.ai/tiers)</sub> | `https://api.meganova.ai/v1` |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://notebooks.amd.com/tokenlab)</sub> | `https://api.tokenlab.amd.com/v1` |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://uncensoredlabs.dev/)</sub> | `https://uncensoredlabs.dev/v1` |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://docs.adaptionlabs.ai/inference-stacks/models/)</sub> | `https://api.prod.adaptionlabs.ai/api/v1` |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://opencsg.com/)</sub> | `https://opencsg.com/aigateway/v1` |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://docs.voyageai.com/docs/pricing)</sub> | `https://api.voyageai.com/v1` |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://hackrouter.ai/)</sub> | `https://api.hackrouter.ai/v1` |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://llmtr.com/en/terms)</sub> | `https://llmtr.com/v1` |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://inpherio.co.uk/)</sub> | `https://inpherio.co.uk/v1` |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://poixe.com/)</sub> | `https://api.poixe.com/v1` |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://routeway.ai/)</sub> | `https://api.routeway.ai/v1` |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://aethercomputee.com/)</sub> | `https://api.aethercomputee.com/v1` |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://architect.co/inference/)</sub> | `https://router.inference.ai.exchange/v1` |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://bazaarlink.ai/free)</sub> | `https://api.bazaarlink.ai/v1` |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://llm.kiwi/pricing)</sub> | `https://api.llm.kiwi/v1` |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://platform.publicai.co/docs)</sub> | `https://api.publicai.co/v1` |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://docs.sea-lion.ai/guides/inferencing/api)</sub> | `https://api.sea-lion.ai/v1` |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://agnes-ai.com)</sub> | `https://apihub.agnes-ai.com/v1` |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://inference.dahl.global/)</sub> | `https://inference.dahl.global/v1` |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://kiosapi.id/pricing)</sub> | `https://api.kiosapi.id/v1` |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://opentyphoon.ai)</sub> | `https://api.opentyphoon.ai/v1` |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://tokenharbor.ai)</sub> | `https://tokenharbor.ai/v1` |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://www.coze.com/)</sub> | `https://api.coze.com/v1` |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview)</sub> | <sub>native API only — [setup guide](https://free-llm.com/provider/vertex-ai-express)</sub> |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://simplellm.eu/docs/)</sub> | `https://api.simplellm.eu/v1` |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://tokenrouter.com/models)</sub> | `https://api.tokenrouter.com/v1` |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://www.hpc-ai.com/model-apis)</sub> | `https://api.hpc-ai.com/inference/v1` |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://kado.so/)</sub> | `https://api.kado.so/v1` |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://raon.krafton.ai/en/)</sub> | `https://raon-api.krafton.ai/v1` |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://docs.exaone.ai/en)</sub> | `https://api.exaone.ai/v1` |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://docs.mixlayer.com/credits-and-limits)</sub> | `https://models.mixlayer.ai/v1` |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://zro.moonmath.ai)</sub> | `https://zro.moonmath.ai/v1` |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://docs.bytez.com/model-api/docs/billing)</sub> | `https://api.bytez.com/models/v2/openai/v1` |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ Email sign-up · [🔑&nbsp;Get&nbsp;key](https://replicate.com/)</sub> | <sub>native API only — [setup guide](https://free-llm.com/provider/replicate)</sub> |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://regolo.ai)</sub> | `https://api.regolo.ai/v1` |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://developer.amd.com.cn/radeon/tokenfactory)</sub> | `https://developer.amd.com.cn/radeon/api/v1` |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://www.sensenova.cn/token-plan)</sub> | `https://token.sensenova.cn/v1` |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://gonkabroker.com)</sub> | `https://proxy.gonkabroker.com/v1` |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://www.volcengine.com/product/ark)</sub> | `https://ark.cn-beijing.volces.com/api/v3` |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://maas.antdigital.com/)</sub> | `https://maas-api.antdigital.com/v1` |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://moark.com/docs/FAQ)</sub> | `https://api.moark.com/v1` |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://www.sarvam.ai/api-pricing)</sub> | `https://api.sarvam.ai/v1` |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://www.xfyun.cn/doc/spark/HTTP调用文档.html)</sub> | `https://spark-api-open.xf-yun.com/v1` |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 Phone check · [🔑&nbsp;Get&nbsp;key](https://munito.ai)</sub> | `https://api.munito.ai/inference/v1` |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 Card required · [🔑&nbsp;Get&nbsp;key](https://axforge.ai/)</sub> | `https://api.axforge.ai/v1` |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 Card required · [🔑&nbsp;Get&nbsp;key](https://docs.sailresearch.com/pricing)</sub> | `https://api.sailresearch.com/v1` |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 Card required · [🔑&nbsp;Get&nbsp;key](https://www.ibm.com/products/watsonx-ai/pricing)</sub> | <sub>native API only — [setup guide](https://free-llm.com/provider/ibm-watsonx)</sub> |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 Card required · [🔑&nbsp;Get&nbsp;key](https://www.aionlabs.ai/pricing/)</sub> | `https://api.aionlabs.ai/v1` |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 Card required · [🔑&nbsp;Get&nbsp;key](https://portal.nousresearch.com)</sub> | `https://inference-api.nousresearch.com/v1` |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 Card required · [🔑&nbsp;Get&nbsp;key](https://platform.reflection.ai/)</sub> | `https://api.reflection.ai/openai/v1` |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 Card required · [🔑&nbsp;Get&nbsp;key](https://www.tencentcloud.com/act/pro/tokenhub)</sub> | `https://tokenhub-intl.tencentcloudmaas.com/v1` |
<!--TABLE:QUICKREF:END-->

---

## How this list stays accurate

- **Official sources only.** Before an entry goes live, its free tier is checked on the provider's own pricing page, docs or public `/v1/models` list. Third-party lists and blog posts don't count.
- **Rebuilt every night.** The tables in this README, the [free-tier changelog](FREE-TIER-CHANGELOG.md) and the router's catalog snapshot are regenerated daily from the free-llm.com database. Hand edits to the tables are overwritten; corrections go in the data.
- **Nothing silently disappears.** When a model or a provider stops being free, it is marked as such and logged with its date in the [changelog](https://free-llm.com/changelog) ([RSS](https://free-llm.com/changelog-feed)), instead of vanishing.
- **Readers keep it honest.** Many changes come from people who noticed a free tier ending. If you spot one, [open a correction](https://github.com/nejib1/Free-LLM/issues/new/choose) with a link to the official page, or use the report button on the provider's page.
- **No key pools.** Services that resell or share access to other companies' models ("free Claude/GPT keys") are never listed.
- **Only official endpoints and your own free key.** No reverse-engineered web apps, no spoofing of other tools' free plans, no "star this repo to unlock". Every model is listed with the exact API ID you send.

---

## FAQ

<details>
<summary><strong>Are these APIs really free?</strong></summary>

Yes, within limits. "Free" here means you can make real API calls without paying: a rate-limited free tier, a renewable allowance, or one-time sign-up credits. None of them is unlimited; the limits are listed for each provider. Local tools such as Ollama are the only truly unlimited option, because they run on your own hardware.
</details>

<details>
<summary><strong>Do I need a credit card?</strong></summary>

For most providers, no. Each entry is labelled 🟢 no card, ✉️ email sign-up, 📱 phone verification or 💳 card required. A card on file is sometimes needed to unlock a free tier even though nothing is charged; those providers are clearly marked.
</details>

<details>
<summary><strong>Which one should I start with?</strong></summary>

For most people: [Google AI Studio](https://free-llm.com/provider/google-ai-studio) (Gemini, long context, images), [Groq](https://free-llm.com/provider/groq-cloud) (speed) and [OpenRouter](https://free-llm.com/provider/openrouter) (many free models behind one key). All three work without a card. See [Start here](#-start-here-the-best-free-picks-right-now) for other needs.
</details>

<details>
<summary><strong>Can I use free tiers in production or for commercial work?</strong></summary>

It depends on the provider. Some free tiers are explicitly for evaluation or non-commercial use (Cohere's trial keys, for example), and free models on some gateways may use your prompts for training. Read the provider's terms before building on it, and plan a fallback: free tiers can change with little notice.
</details>

<details>
<summary><strong>Are my prompts private?</strong></summary>

Not always. Some free models, especially on aggregators, may log or train on inputs. Check the provider's data policy, avoid sending secrets or personal data to a free endpoint, or run a local model when privacy matters.
</details>

<details>
<summary><strong>What happens when I hit the limit?</strong></summary>

The API returns HTTP `429 Too Many Requests` until the window resets (per minute, per day or per month, depending on the provider). Retrying with backoff, switching to another provider that serves the same model, or using the [Free-LLM Router](#-free-llm-router-many-small-free-plans-one-big-one) keeps things running.
</details>

<details>
<summary><strong>Is there a machine-readable version?</strong></summary>

Yes: [free-llm.com/catalog.json](https://free-llm.com/catalog.json) lists every free provider and model with base URLs and limits. The router uses it, and you can too.
</details>

---

## Guides

In-depth guides on [free-llm.com/guides](https://free-llm.com/guides/), kept up to date with the same data:

| Getting started | Coding | Going further |
|:---|:---|:---|
| [Best free LLM APIs in 2027](https://free-llm.com/guides/best-free-llm-apis-2027) | [Claude Code for free](https://free-llm.com/guides/claude-code-free) | [Never hit a rate limit: fallback chains](https://free-llm.com/guides/free-llm-fallback-system) |
| [Ultimate free LLM API guide](https://free-llm.com/guides/ultimate-free-llm-api-guide) | [Best free LLMs for coding](https://free-llm.com/guides/best-free-llm-for-coding) | [Free LLM API rate limits compared](https://free-llm.com/guides/free-llm-api-rate-limits) |
| [Free Gemini API key: limits and setup](https://free-llm.com/guides/free-gemini-api-key-setup) | [DeepSeek for free through an API](https://free-llm.com/guides/free-deepseek-api) | [Free vision LLM APIs](https://free-llm.com/guides/free-vision-llm-apis) |
| [Gemini vs ChatGPT: the free tiers](https://free-llm.com/guides/gemini-vs-chatgpt-free) | [How to use OpenRouter](https://free-llm.com/guides/how-to-use-openrouter) | [OpenRouter alternatives](https://free-llm.com/guides/openrouter-alternatives) |
| [Best free LLM APIs in 2026](https://free-llm.com/guides/best-free-llm-apis-2026) | [Free embeddings APIs](https://free-llm.com/guides/free-embeddings-api) | [Local LLMs with Ollama](https://free-llm.com/guides/local-llm-ollama-guide) |

📰 Monthly report: [what changed in December 2026](https://free-llm.com/guides/free-llm-apis-december-2026-what-changed) · [November 2026](https://free-llm.com/guides/free-llm-apis-november-2026-what-changed) · [2026 in review](https://free-llm.com/guides/free-llm-apis-2026-year-in-review)

---

## Code examples

[`code-examples/`](code-examples/) has a folder per provider with a `python.py`, a `javascript.js`, a `curl.sh` and a README with its free models; add your key and run.

**By coding assistant:** [Claude Code](code-examples/claude-code.md) · [Cursor](code-examples/cursor.md) · [Codex CLI](code-examples/codex.md) · [OpenCode](code-examples/opencode.md)

**By framework:** [LangChain](code-examples/frameworks/langchain-python.md) · [LangChain.js](code-examples/frameworks/langchain-js.md) · [LlamaIndex](code-examples/frameworks/llamaindex.md) · [CrewAI](code-examples/frameworks/crewai.md) · [Pydantic AI](code-examples/frameworks/pydantic-ai.md) · [OpenAI Agents SDK](code-examples/frameworks/openai-agents-sdk.md) · [Vercel AI SDK](code-examples/frameworks/vercel-ai-sdk.md) · [LiteLLM](code-examples/frameworks/litellm.md) · [Agno](code-examples/frameworks/agno.md) · [smolagents](code-examples/frameworks/smolagents.md) · [DSPy](code-examples/frameworks/dspy.md) · [Google ADK](code-examples/frameworks/google-adk.md) · [n8n](code-examples/frameworks/n8n.md) · [Dify](code-examples/frameworks/dify.md) · [Open WebUI](code-examples/frameworks/open-webui.md)

<!--CODEEX:PROVIDERS:START-->
**By provider (94):** [Adaption](code-examples/adaption-labs) · [AetherComputee](code-examples/aethercomputee) · [Agnes AI](code-examples/agnes-ai) · [AI Horde (OpenAI-compatible front)](code-examples/ai-horde) · [AIHubMix (free models)](code-examples/aihubmix) · [Aion Labs](code-examples/aion-labs) · [AMD Radeon Cloud (Token Factory)](code-examples/amd-radeon-cloud-china) · [AMD Token Lab](code-examples/amd-token-lab) · [Ant Digital DTMaaS](code-examples/ant-digital-dtmaas) · [Anti-Refusal](code-examples/anti-refusal) · [Architect Inference](code-examples/architect-inference) · [Arka (BuildItOmi)](code-examples/arka-builditomi) · [AxForge](code-examples/axforge) · [Baichuan AI](code-examples/baichuan) · [Baseten](code-examples/baseten) · [BazaarLink](code-examples/bazaarlink) · [BF16](code-examples/bf16) · [Bytez](code-examples/bytez) · [Cerebras](code-examples/cerebras) · [CLoD](code-examples/clod) · [Cloudflare Workers AI](code-examples/cloudflare-workers-ai) · [Cohere](code-examples/cohere) · [Coze](code-examples/coze) · [Dahl Inference](code-examples/dahl-inference) · [dl.new](code-examples/dl-new) · [EdgeOne Makers Models](code-examples/edgeone-makers) · [Fireworks AI](code-examples/fireworks-ai) · [FLOPMesh](code-examples/flopmesh) · [FreeInference](code-examples/freeinference) · [Gonka Broker](code-examples/gonka-broker) · [Google AI Studio](code-examples/google-ai-studio) · [Google Vertex AI express mode (Gemini Enterprise Agent Platform)](code-examples/vertex-ai-express) · [Groq](code-examples/groq-cloud) · [Hackrouter](code-examples/hackrouter) · [Heli](code-examples/heli) · [HPC-AI Model APIs](code-examples/hpc-ai) · [IBM watsonx.ai (Lite plan)](code-examples/ibm-watsonx) · [iFlytek Spark Lite](code-examples/iflytek-spark) · [Inferbase](code-examples/inferbase) · [Infercom](code-examples/infercom) · [Inola](code-examples/inola) · [Inpherio](code-examples/inpherio) · [Jina AI (Embeddings / Reader API)](code-examples/jina-ai) · [Kado](code-examples/kado) · [Kilo AI Gateway](code-examples/kilo-gateway) · [Kiosapi.id](code-examples/kiosapi) · [KRAFTON Raon](code-examples/krafton-raon) · [LG EXAONE](code-examples/lg-exaone) · [Liquid AI](code-examples/liquid-ai) · [LLM.kiwi](code-examples/llm-kiwi) · [LLMTR](code-examples/llmtr) · [MegaNova AI](code-examples/meganova) · [Mixlayer](code-examples/mixlayer) · [Moark (Gitee AI)](code-examples/moark) · [ModelScope](code-examples/modelscope) · [Munito AI](code-examples/munito-ai) · [NexRoute](code-examples/nexroute) · [Nous Portal](code-examples/nous-portal) · [NVIDIA NIM](code-examples/nvidia-nim) · [OpenRouter](code-examples/openrouter) · [OpenTyphoon (Typhoon API)](code-examples/opentyphoon) · [OrcaRouter](code-examples/orcarouter) · [OVH AI Endpoints](code-examples/ovh-ai) · [Plugsky](code-examples/plugsky) · [Poixe AI](code-examples/poixe-aipoixe-ai) · [Pollinations.ai](code-examples/pollinations-ai) · [Public AI](code-examples/public-ai) · [Qwen (Alibaba)](code-examples/qwen-alibaba) · [Reflection AI](code-examples/reflection-ai) · [Regolo.ai](code-examples/regolo-ai) · [Replicate](code-examples/replicate) · [Requesty](code-examples/requesty) · [Routeway](code-examples/routeway) · [Sail Research](code-examples/sail-research) · [Sarvam AI](code-examples/sarvam-ai) · [Scaleway Generative APIs](code-examples/scaleway) · [SEA-LION API](code-examples/sea-lion) · [SenseNova (SenseTime)](code-examples/sensenova) · [SiliconFlow](code-examples/siliconflow) · [SimpleLLM](code-examples/simplellm) · [Tencent Cloud TokenHub](code-examples/tencent-tokenhub) · [TensorNet App](code-examples/tensornet-app) · [Token Harbor](code-examples/token-harbor) · [TokenRouter](code-examples/tokenrouter) · [TrueOpen](code-examples/trueopen) · [UncensoredLabs](code-examples/uncensoredlabs) · [Vaaya](code-examples/vaaya) · [Vercel AI Gateway](code-examples/vercel-ai-gateway) · [VLM Run Gateway](code-examples/vlm-run) · [Volcengine Ark (ByteDance Doubao)](code-examples/volcengine-ark) · [Voyage AI (embeddings & rerankers)](code-examples/voyage-ai) · [Z.AI (GLM)](code-examples/z-ai) · [Zhipu BigModel (China)](code-examples/zhipu-bigmodel) · [Zro (MoonMath)](code-examples/zro)
<!--CODEEX:PROVIDERS:END-->

**Local / Self-Hosted:** [BentoML](code-examples/bentoml) · [GPT4All](code-examples/gpt4all) · [Jan.ai](code-examples/jan-ai) · [KoboldCpp](code-examples/koboldcpp) · [llama.cpp](code-examples/llama-cpp) · [llamafile](code-examples/llamafile) · [LM Studio](code-examples/lm-studio) · [Ollama](code-examples/ollama) · [Text Gen WebUI](code-examples/text-generation-webui)

<details>
<summary><strong>Repository structure</strong></summary>

```
Free-LLM/
├── README.md                  ← You are here (English)
├── README.zh-CN.md            ← 简体中文
├── README.zh-TW.md            ← 繁體中文
├── README.ja.md               ← 日本語
├── README.ko.md               ← 한국어
├── FREE-TIER-CHANGELOG.md     ← Every free tier that started or ended, by date
├── code-examples/             ← Ready-to-run snippets, per provider and per coding tool
├── data/providers.json        ← The whole dataset as JSON (MIT), rebuilt nightly
├── skills/free-llm-apis/      ← Agent Skill for Claude and other agents
├── apps/                      ← 10 free AI apps, one short file each
├── STATUS.md                  ← Daily live check of every provider
├── router/                    ← Free-LLM Router (source, tests, docs)
├── package.json · Dockerfile  ← Install or run the router
├── CHANGELOG.md               ← Router release notes
├── CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md · SUPPORT.md
└── LICENSE                    ← MIT
```
</details>

---

## 🤖 For AI agents and apps: Agent Skill and JSON feed

**Agent Skill.** [`skills/free-llm-apis/SKILL.md`](skills/free-llm-apis/SKILL.md) teaches Claude Code, Claude Desktop and other agents that read skills how to pick a free provider, with base URLs, limits, sign-up requirements and model IDs. It is regenerated every night from the same data as this page, so your agent never recommends a dead free tier.

```bash
# Claude Code: personal skill
mkdir -p ~/.claude/skills/free-llm-apis
curl -fsSL https://raw.githubusercontent.com/nejib1/Free-LLM/main/skills/free-llm-apis/SKILL.md -o ~/.claude/skills/free-llm-apis/SKILL.md
```

**JSON feed.** Every provider and free model, with `base_url`, limits, sign-up requirement and model IDs, under the MIT license:

| Source | URL |
|:---|:---|
| Live | `https://free-llm.com/catalog.json` |
| CDN (daily) | `https://cdn.jsdelivr.net/gh/nejib1/Free-LLM@main/data/providers.json` |
| Mirror for mainland China | `https://cdn.jsdmirror.com/gh/nejib1/Free-LLM@main/data/providers.json` |

Build your own tool on it (a picker, a bot, a dashboard): no key, no rate limit on the CDN.

---

## Contributing

Corrections are the most useful contribution: free tiers change faster than anyone can track alone.

1. **Something is wrong or outdated?** [Open a data correction](https://github.com/nejib1/Free-LLM/issues/new/choose) with a link to the provider's official page. A PR that edits a table works too: the tables are rebuilt every night, so we apply the fact to the database and credit you as a co-author.
2. **A provider is missing?** Use the [submit form](https://free-llm.com/submit) or the "Add a provider" issue form. Vendors are welcome to submit their own service; just say so.
3. **A config for a tool we don't cover?** PRs to [`code-examples/`](code-examples/) and to the router are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

**What gets listed:** real free API access (free tier, renewable allowance or clearly labelled trial credits), publicly available (no waitlist or closed beta), operated by the provider itself (no resold or pooled keys), and verified on an official page.

---

## 🙌 Contributors

<!--CONTRIBUTORS:START-->
Every contribution we use is credited: your name here and in [CONTRIBUTORS.md](CONTRIBUTORS.md), co-author credit on the commit (so you show up in GitHub's Contributors list) and a thank-you in the issue. Data corrections count as much as code.

<table>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/octo-patch"><img src="https://avatars.githubusercontent.com/u/266937838?v=4&s=80" width="64" height="64" alt="octo-patch"><br><sub><b>octo-patch</b></sub></a><br><sub title="MiniMax-M3.1-Flash in auto:reasoning routes, with a regression test, MiniMax M4 recognized as an always-thinking model">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/40">#40</a> <a href="https://github.com/nejib1/Free-LLM/issues/68">#68</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/tridev-tej"><img src="https://avatars.githubusercontent.com/u/188414140?v=4&s=80" width="64" height="64" alt="tridev-tej"><br><sub><b>tridev-tej</b></sub></a><br><sub title="--json output for status, models and providers, with a CLI test">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/43">#43</a> <a href="https://github.com/nejib1/Free-LLM/issues/45">#45</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/astocero-stack"><img src="https://avatars.githubusercontent.com/u/300149493?v=4&s=80" width="64" height="64" alt="astocero-stack"><br><sub><b>astocero-stack</b></sub></a><br><sub title="OpenCode setup guide">📖 Docs</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alfa-reza"><img src="https://avatars.githubusercontent.com/u/239479281?v=4&s=80" width="64" height="64" alt="alfa-reza"><br><sub><b>alfa-reza</b></sub></a><br><sub title="Vercel AI Gateway, Kilo AI Gateway, Routeway, Api.Airforce, LLM7.io models">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/9">#9</a> <a href="https://github.com/nejib1/Free-LLM/issues/10">#10</a> <a href="https://github.com/nejib1/Free-LLM/issues/11">#11</a> <a href="https://github.com/nejib1/Free-LLM/issues/12">#12</a> <a href="https://github.com/nejib1/Free-LLM/issues/15">#15</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alexstalkingking-ai"><img src="https://avatars.githubusercontent.com/u/294624862?v=4&s=80" width="64" height="64" alt="alexstalkingking-ai"><br><sub><b>alexstalkingking-ai</b></sub></a><br><sub title="First OpenCode guide proposal">📖 Docs <a href="https://github.com/nejib1/Free-LLM/issues/7">#7</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DecayingSec"><img src="https://avatars.githubusercontent.com/u/56653747?v=4&s=80" width="64" height="64" alt="DecayingSec"><br><sub><b>DecayingSec</b></sub></a><br><sub title="Nous Portal asks for a payment method">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/APT37"><img src="https://avatars.githubusercontent.com/u/175374158?v=4&s=80" width="64" height="64" alt="APT37"><br><sub><b>APT37</b></sub></a><br><sub title="Screenshots that settled the Nous Portal card question">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/yummy342"><img src="https://avatars.githubusercontent.com/u/287117562?v=4&s=80" width="64" height="64" alt="yummy342"><br><sub><b>yummy342</b></sub></a><br><sub title="FreeModel">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/20">#20</a> <a href="https://github.com/nejib1/Free-LLM/issues/21">#21</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/autoimago"><img src="https://avatars.githubusercontent.com/u/231848405?v=4&s=80" width="64" height="64" alt="autoimago"><br><sub><b>autoimago</b></sub></a><br><sub title="Dahl Inference details">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/23">#23</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/K-3-LT"><img src="https://avatars.githubusercontent.com/u/76082878?v=4&s=80" width="64" height="64" alt="K-3-LT"><br><sub><b>K-3-LT</b></sub></a><br><sub title="IteraCompute promotion terms and end date">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/26">#26</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vvvvking"><img src="https://avatars.githubusercontent.com/u/270492221?v=4&s=80" width="64" height="64" alt="vvvvking"><br><sub><b>vvvvking</b></sub></a><br><sub title="NovAI permanent free tier and models">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/28">#28</a> <a href="https://github.com/nejib1/Free-LLM/issues/32">#32</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/abdeshahi"><img src="https://avatars.githubusercontent.com/u/300836033?v=4&s=80" width="64" height="64" alt="abdeshahi"><br><sub><b>abdeshahi</b></sub></a><br><sub title="Claude Code guide: Anthropic format, ANTHROPIC_MODEL, proxy setup">📖 Docs <a href="https://github.com/nejib1/Free-LLM/issues/29">#29</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/noraj"><img src="https://avatars.githubusercontent.com/u/16578570?v=4&s=80" width="64" height="64" alt="noraj"><br><sub><b>noraj</b></sub></a><br><sub title="Hetzner Inference sign-up requirements">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/30">#30</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/waylake"><img src="https://avatars.githubusercontent.com/u/101973534?v=4&s=80" width="64" height="64" alt="waylake"><br><sub><b>waylake</b></sub></a><br><sub title="Inferaft">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/33">#33</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/Volko61"><img src="https://avatars.githubusercontent.com/u/147256076?v=4&s=80" width="64" height="64" alt="Volko61"><br><sub><b>Volko61</b></sub></a><br><sub title="cheapllm.shop details">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/34">#34</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/itzosama"><img src="https://avatars.githubusercontent.com/u/55598032?v=4&s=80" width="64" height="64" alt="itzosama"><br><sub><b>itzosama</b></sub></a><br><sub title="Ollama Cloud Beam no longer free">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/35">#35</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/CarpeNecopinum"><img src="https://avatars.githubusercontent.com/u/2080713?v=4&s=80" width="64" height="64" alt="CarpeNecopinum"><br><sub><b>CarpeNecopinum</b></sub></a><br><sub title="Mistral API no longer free">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/37">#37</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JoursBleu"><img src="https://avatars.githubusercontent.com/u/22388449?v=4&s=80" width="64" height="64" alt="JoursBleu"><br><sub><b>JoursBleu</b></sub></a><br><sub title="AMD Radeon Cloud Token Factory">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/38">#38</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DoSpamu"><img src="https://avatars.githubusercontent.com/u/63198180?v=4&s=80" width="64" height="64" alt="DoSpamu"><br><sub><b>DoSpamu</b></sub></a><br><sub title="Added AMD Token Lab">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/47">#47</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/pvnpll"><img src="https://avatars.githubusercontent.com/u/279043762?v=4&s=80" width="64" height="64" alt="pvnpll"><br><sub><b>pvnpll</b></sub></a><br><sub title="SSH tunnel tip in doctor, status and dashboard, Corrected AxForge">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/46">#46</a> <a href="https://github.com/nejib1/Free-LLM/issues/50">#50</a> <a href="https://github.com/nejib1/Free-LLM/issues/67">#67</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/weare-linkrra"><img src="https://avatars.githubusercontent.com/u/355012752?v=4&s=80" width="64" height="64" alt="weare-linkrra"><br><sub><b>weare-linkrra</b></sub></a><br><sub title="Synap free tier check">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/49">#49</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/xenxenxen00"><img src="https://avatars.githubusercontent.com/u/279291135?v=4&s=80" width="64" height="64" alt="xenxenxen00"><br><sub><b>xenxenxen00</b></sub></a><br><sub title="Added UncensoredLabs, Corrected UncensoredLabs">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/58">#58</a> <a href="https://github.com/nejib1/Free-LLM/issues/95">#95</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/nontheking"><img src="https://avatars.githubusercontent.com/u/192228825?v=4&s=80" width="64" height="64" alt="nontheking"><br><sub><b>nontheking</b></sub></a><br><sub title="Corrected AMD Radeon Cloud (Token Factory), Corrected Regolo.ai">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/59">#59</a> <a href="https://github.com/nejib1/Free-LLM/issues/65">#65</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vaishnavsm"><img src="https://avatars.githubusercontent.com/u/22424769?v=4&s=80" width="64" height="64" alt="vaishnavsm"><br><sub><b>vaishnavsm</b></sub></a><br><sub title="Added Kado via free-llm.com">🔍 Data</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Pazaak"><img src="https://avatars.githubusercontent.com/u/12625721?v=4&s=80" width="64" height="64" alt="Pazaak"><br><sub><b>Pazaak</b></sub></a><br><sub title="router: retired Cloudflare models and long requests (#55), model ratings and name spellings (#101)">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/55">#55</a> <a href="https://github.com/nejib1/Free-LLM/issues/101">#101</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alichherawalla"><img src="https://avatars.githubusercontent.com/u/4958010?v=4&s=80" width="64" height="64" alt="alichherawalla"><br><sub><b>alichherawalla</b></sub></a><br><sub title="Off Grid AI Desktop in the local tools table">📖 Docs <a href="https://github.com/nejib1/Free-LLM/issues/51">#51</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/ruspea"><img src="https://avatars.githubusercontent.com/u/10578506?v=4&s=80" width="64" height="64" alt="ruspea"><br><sub><b>ruspea</b></sub></a><br><sub title="Added Inpherio, Corrected Inpherio">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/63">#63</a> <a href="https://github.com/nejib1/Free-LLM/issues/70">#70</a> <a href="https://github.com/nejib1/Free-LLM/issues/82">#82</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yash24575"><img src="https://avatars.githubusercontent.com/u/294737716?v=4&s=80" width="64" height="64" alt="yash24575"><br><sub><b>yash24575</b></sub></a><br><sub title="Added AetherComputee">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/ApoorvKhanna"><img src="https://avatars.githubusercontent.com/u/2233559?v=4&s=80" width="64" height="64" alt="ApoorvKhanna"><br><sub><b>ApoorvKhanna</b></sub></a><br><sub title="Added Vaaya, Corrected Vaaya">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/69">#69</a> <a href="https://github.com/nejib1/Free-LLM/issues/84">#84</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/mihail-gribov"><img src="https://avatars.githubusercontent.com/u/133921329?v=4&s=80" width="64" height="64" alt="mihail-gribov"><br><sub><b>mihail-gribov</b></sub></a><br><sub title="Added Inola, Corrected Inola">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/73">#73</a> <a href="https://github.com/nejib1/Free-LLM/issues/77">#77</a> <a href="https://github.com/nejib1/Free-LLM/issues/106">#106</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Grexlabs"><img src="https://avatars.githubusercontent.com/u/250652374?v=4&s=80" width="64" height="64" alt="Grexlabs"><br><sub><b>Grexlabs</b></sub></a><br><sub title="Added GrexLabs">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/76">#76</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Ngnhatnam4"><img src="https://avatars.githubusercontent.com/u/147258397?v=4&s=80" width="64" height="64" alt="Ngnhatnam4"><br><sub><b>Ngnhatnam4</b></sub></a><br><sub title="Updated Google AI Studio via free-llm.com">🔍 Data</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/raullenchai"><img src="https://avatars.githubusercontent.com/u/989846?v=4&s=80" width="64" height="64" alt="raullenchai"><br><sub><b>raullenchai</b></sub></a><br><sub title="Rapid-MLX in the local tools table">📖 Docs <a href="https://github.com/nejib1/Free-LLM/issues/83">#83</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/josecartro"><img src="https://avatars.githubusercontent.com/u/8457175?v=4&s=80" width="64" height="64" alt="josecartro"><br><sub><b>josecartro</b></sub></a><br><sub title="Corrected AxForge">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/66">#66</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/KhadaZane"><img src="https://avatars.githubusercontent.com/u/105927427?v=4&s=80" width="64" height="64" alt="KhadaZane"><br><sub><b>KhadaZane</b></sub></a><br><sub title="Corrected OrcaRouter">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/79">#79</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/johannoriel"><img src="https://avatars.githubusercontent.com/u/170939618?v=4&s=80" width="64" height="64" alt="johannoriel"><br><sub><b>johannoriel</b></sub></a><br><sub title="Found that install.sh was refused for curl">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/81">#81</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/laizhi066-cloud"><img src="https://avatars.githubusercontent.com/u/272087269?v=4&s=80" width="64" height="64" alt="laizhi066-cloud"><br><sub><b>laizhi066-cloud</b></sub></a><br><sub title="Added Ant Digital DTMaaS">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/86">#86</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/sinameraji"><img src="https://avatars.githubusercontent.com/u/6380359?v=4&s=80" width="64" height="64" alt="sinameraji"><br><sub><b>sinameraji</b></sub></a><br><sub title="Added dl.new">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/87">#87</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/jamg26"><img src="https://avatars.githubusercontent.com/u/44177731?v=4&s=80" width="64" height="64" alt="jamg26"><br><sub><b>jamg26</b></sub></a><br><sub title="Added OakLM, Corrected OakLM, fixed the OakLM code examples (#102)">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/89">#89</a> <a href="https://github.com/nejib1/Free-LLM/issues/99">#99</a> <a href="https://github.com/nejib1/Free-LLM/issues/102">#102</a> <a href="https://github.com/nejib1/Free-LLM/issues/107">#107</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/joachimber"><img src="https://avatars.githubusercontent.com/u/243000241?v=4&s=80" width="64" height="64" alt="joachimber"><br><sub><b>joachimber</b></sub></a><br><sub title="Added FLOPMesh">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/92">#92</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/frederik-maker"><img src="https://avatars.githubusercontent.com/u/234253016?v=4&s=80" width="64" height="64" alt="frederik-maker"><br><sub><b>frederik-maker</b></sub></a><br><sub title="Added TensorNet App">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/93">#93</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yanstd888"><img src="https://avatars.githubusercontent.com/u/259196357?v=4&s=80" width="64" height="64" alt="yanstd888"><br><sub><b>yanstd888</b></sub></a><br><sub title="Added SuperToken, Corrected SuperToken">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/94">#94</a> <a href="https://github.com/nejib1/Free-LLM/issues/104">#104</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/builditomi-founder"><img src="https://avatars.githubusercontent.com/u/361274742?v=4&s=80" width="64" height="64" alt="builditomi-founder"><br><sub><b>builditomi-founder</b></sub></a><br><sub title="Added Arka (BuildItOmi), Corrected Arka (BuildItOmi)">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/96">#96</a> <a href="https://github.com/nejib1/Free-LLM/issues/105">#105</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JaredStivala"><img src="https://avatars.githubusercontent.com/u/155894074?v=4&s=80" width="64" height="64" alt="JaredStivala"><br><sub><b>JaredStivala</b></sub></a><br><sub title="Added DropRouter">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/97">#97</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/geoff-jiang"><img src="https://avatars.githubusercontent.com/u/133423015?v=4&s=80" width="64" height="64" alt="geoff-jiang"><br><sub><b>geoff-jiang</b></sub></a><br><sub title="Router tests run on every pull request">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/91">#91</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/AntiRefusalAPI"><img src="https://avatars.githubusercontent.com/u/370373721?v=4&s=80" width="64" height="64" alt="AntiRefusalAPI"><br><sub><b>AntiRefusalAPI</b></sub></a><br><sub title="Added Anti-Refusal">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/100">#100</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/borroza"><img src="https://avatars.githubusercontent.com/u/75642601?v=4&s=80" width="64" height="64" alt="borroza"><br><sub><b>borroza</b></sub></a><br><sub title="Added NexRoute">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/103">#103</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/slammingprogramming"><img src="https://avatars.githubusercontent.com/u/137578700?v=4&s=80" width="64" height="64" alt="slammingprogramming"><br><sub><b>slammingprogramming</b></sub></a><br><sub title="AetherComputee sign-in report">🐛 Report <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/deepa-wagent"><img src="https://avatars.githubusercontent.com/u/350852977?v=4&s=80" width="64" height="64" alt="deepa-wagent"><br><sub><b>deepa-wagent</b></sub></a><br><sub title="Added AI API">🔍 Data <a href="https://github.com/nejib1/Free-LLM/issues/108">#108</a></sub></td></tr>
</table>

**Want your name here?** Report a free tier that changed, add a provider, improve a guide, or pick a [`good first issue`](https://github.com/nejib1/Free-LLM/labels/good%20first%20issue) in the router.
<!--CONTRIBUTORS:END-->

---

## Links and support

- 🌐 [free-llm.com](https://free-llm.com) · 🧠 [Free models](https://free-llm.com/models) · 🆚 [Compare](https://free-llm.com/compare) · 📚 [Guides](https://free-llm.com/guides/) · 📰 [Changelog](https://free-llm.com/changelog) ([RSS](https://free-llm.com/changelog-feed))
- 🧩 [JSON catalog](https://free-llm.com/catalog.json) · ⚡ [Router](https://free-llm.com/router) · ➕ [Submit a provider](https://free-llm.com/submit) · 🏆 [Hall of Fame](https://free-llm.com/hall-of-fame)
- 💬 Questions and ideas: [GitHub Discussions](https://github.com/nejib1/Free-LLM/discussions) · 🐛 Bugs and corrections: [issues](https://github.com/nejib1/Free-LLM/issues/new/choose) ([which form?](SUPPORT.md)) · 🔒 Security: [SECURITY.md](SECURITY.md) · 🤝 [Code of conduct](CODE_OF_CONDUCT.md)
- 🤝 Sponsor the project: [how it works](https://free-llm.com/advertise). Sponsors are always labelled and never change a ranking.

If this list saved you time, a ⭐ helps other people find it.

[![Star History Chart](https://api.star-history.com/svg?repos=nejib1/Free-LLM&type=Date)](https://star-history.com/#nejib1/Free-LLM&Date)

**License:** MIT, see [LICENSE](LICENSE).

---

<p align="center"><sub>Tables rebuilt automatically from the live directory — last updated: <!--LASTSYNC:START-->2027-01-02<!--LASTSYNC:END--></sub></p>
