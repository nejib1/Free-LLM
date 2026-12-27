<div align="center">

# ⚡ Free-LLM Router

**All the free AI APIs behind one address. If one is busy, the next one answers — instantly.**

Use Claude Code, Codex, Cursor, OpenCode, Aider, Open WebUI or your own code on **free** models from Google Gemini, Groq, OpenRouter, NVIDIA, Cloudflare, Cohere and 60+ other providers — without juggling keys, limits and errors.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](../LICENSE)
![Node 18+](https://img.shields.io/badge/node-18%2B-brightgreen)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-blue)
[![Live catalog](https://img.shields.io/badge/catalog-free--llm.com-orange)](https://free-llm.com)

</div>

```powershell
irm https://free-llm.com/install.ps1 | iex          # Windows (PowerShell)
```
```bash
curl -fsSL https://free-llm.com/install.sh | sh     # macOS / Linux
```

<sub>That's the whole install: no admin rights, and no Node.js to set up (the installer brings a private copy when you have none). It shows a first answer from a free model before asking for anything, then the router runs at <code>http://localhost:4000</code>. Already have Node.js 18+? <code>npx github:nejib1/Free-LLM</code> works too.</sub>

---

## The idea, in plain words

Dozens of companies give away AI for free: Google, Groq, NVIDIA, Cloudflare, Cohere… But each free plan is **small** (a few requests per minute, a daily cap) and each one has its **own key, own address, own rules**. When a free plan runs out in the middle of your work, your tool just stops.

**Free-LLM Router puts them all behind one address.** Your app talks to the router as if it were OpenAI or Anthropic. For every request, the router:

1. picks the best free model that is **up right now** (quality, speed, quota left);
2. if that provider is slow, down or out of quota, **switches to the next one instantly** — your app never sees the error;
3. learns from every answer (speed, failures, rate limits), so it gets smarter the more you use it.

```
 Claude Code / Codex / Cursor / your app
                  │   one address, one key
                  ▼
        ⚡ Free-LLM Router  (on your computer)
     ┌──────┬──────┬───────┬──────────┬─────────┐
     ▼      ▼      ▼       ▼          ▼         ▼
  Gemini  Groq  OpenRouter  NVIDIA  Cohere  …60+ more
```

<p align="center"><img src="docs/dashboard.png" width="820" alt="Free-LLM Router playground: a coding question answered by a free model, then a second answer after the router switched provider on its own"></p>

### The big advantage

> **Many small free plans, stacked together, behave like one big free plan — that never goes down.**

- 🆓 **Free, for real.** Open source (MIT). No premium tier, no account, no telemetry.
- 📡 **Always up to date — the same day, for everyone.** The list of free providers and models comes live from [free-llm.com](https://free-llm.com), checked by hand against official sources and refreshed automatically every few hours. New free model this morning → in your router this afternoon. No paywall, no 30-day delay.
- 🚀 **Running in a minute.** One command installs it, a guided setup shows where to get the best free keys (most need no credit card), tests each one, and connects your tools. 2–3 keys already give you dozens of strong models.
- 🔌 **One command per tool.** `free-llm setup claude` — Claude Code now runs on free models. Same for Codex, OpenCode, Aider; ready-made recipes for Cursor, Cline, Roo, Kilo, Continue, Zed, JetBrains, Open WebUI, LibreChat…
- 🔒 **100% local and private.** Your keys stay on your computer, encrypted, and each one is only ever sent to its own provider — [details below](#-is-it-safe-yes--100-local-and-private).
- 🪶 **Tiny.** Zero dependencies, a download under 300 KB, Node 18+ (the installer brings a private copy when you have none). No Docker required (but supported).

---

## 🔒 Is it safe? Yes — 100% local and private

The router asks for your API keys, so here is exactly what happens to them:

| | |
|:---|:---|
| 🏠 **Runs on your computer** | It's a small program on your own machine (listening on `localhost` only, by default). There is no Free-LLM server in the middle. |
| 🔐 **Keys stored only on your computer** | In `~/.free-llm/config.json`, encrypted with AES-256-GCM. Never uploaded anywhere — not to free-llm.com, not to any cloud. No account to create. |
| 🎯 **Each key goes only to its own provider** | Your Groq key is only ever sent to `api.groq.com`, your Gemini key only to Google, and so on. Each key is **locked** to its provider's address the first time it's used: if that address ever changed, the router would refuse to send the key and warn you. |
| 🙈 **No telemetry, no tracking** | Your prompts and answers go straight from your computer to the provider. The only other download is the public list of free models ([catalog.json](https://free-llm.com/catalog.json)) — that request carries no identifier, only the router version, the operating system family, the Node.js major version and how the router was installed, so a broken installer or release can be spotted (`FREE_LLM_UA=minimal` sends the version alone). The same file tells the router when a newer version is out. |
| 🔎 **Open source, MIT** | Every line is here. Every network call is in [`src/upstream.js`](src/upstream.js) (providers) and [`src/catalog.js`](src/catalog.js) (public catalog) — check them, or watch the traffic yourself. |
| 🧹 **Easy to remove** | Delete a key from the dashboard or with `free-llm keys remove`. Uninstall = delete `~/.free-llm`. |

> Tip: you can revoke any key at any time on the provider's website — the router simply moves on to your other free providers.

---

## Get started

### 1 · Install and run

```bash
npx github:nejib1/Free-LLM          # try it now
# or install the `free-llm` command permanently:
npm install -g github:nejib1/Free-LLM
```

<details><summary>Other ways: one-line installer, Docker, Windows</summary>

```bash
# macOS / Linux one-liner (no sudo; brings its own Node.js when you have none)
curl -fsSL https://free-llm.com/install.sh | sh

# Windows (PowerShell)
irm https://free-llm.com/install.ps1 | iex

# Docker
docker build -t free-llm https://github.com/nejib1/Free-LLM.git
docker run -d --name free-llm -p 4000:4000 -v free-llm:/data free-llm
docker logs free-llm      # shows your router key
```
</details>

### 2 · Add a few free keys (1 minute each)

The guided setup suggests the best providers and opens the right page. Or later:

```bash
free-llm providers                      # best free providers, with sign-up links
free-llm keys add groq gsk_xxx          # paste a key — tested immediately
```

…or simply open the dashboard at **http://localhost:4000** → *Free keys* → paste.

| Good first picks | Sign-up | Why |
|:---|:---|:---|
| [Google AI Studio](https://free-llm.com/provider/google-ai-studio) | 🟢 no card | Gemini models, big context, images |
| [Groq](https://free-llm.com/provider/groq-cloud) | 🟢 no card | extremely fast |
| [OpenRouter](https://free-llm.com/provider/openrouter) | 🟢 no card | many `:free` models in one key |
| [NVIDIA](https://free-llm.com/provider/nvidia-nim) · [Cloudflare](https://free-llm.com/provider/cloudflare-workers-ai) · [Cohere](https://free-llm.com/provider/cohere) | 📱/🟢 | strong open models, generous limits |

The more keys you add, the more capacity and the fewer interruptions. Several keys for the same provider are rotated automatically.

### 3 · Connect your tools

```bash
free-llm setup claude      # Claude Code   (Opus → auto:smart, Sonnet → auto:coding, Haiku → auto:fast)
free-llm setup codex       # Codex CLI     → then: codex --profile free-llm
free-llm setup opencode    # OpenCode
free-llm setup aider       # Aider
free-llm setup crush       # Crush
free-llm launch qwen       # Qwen Code, Goose, Crush: started with the right settings
free-llm connect           # copy-paste recipes for everything else
free-llm connect roo       # one tool: cline, roo, kilo, continue, zed, goose, crush, gemini, openwebui, librechat…
```

Every change is backed up first (`~/.free-llm/backups`) and undone with `--remove`.

Anything else that speaks the OpenAI API:

| Setting | Value |
|:---|:---|
| Base URL | `http://localhost:4000/v1` |
| API key | your router key (shown at start and in the dashboard) |
| Model | `auto` — or a profile below, or any model id |

```python
from openai import OpenAI
client = OpenAI(base_url="http://localhost:4000/v1", api_key="fllm-…")
print(client.chat.completions.create(model="auto", messages=[{"role": "user", "content": "Hi!"}]).choices[0].message.content)
```

---

## Choose how it picks: profiles

Send one of these as the **model name**:

| Model name | What you get |
|:---|:---|
| `auto` | best overall for this request (your default strategy) |
| `auto:coding` | strongest coding models first — for agents |
| `auto:smart` | most capable first, speed second |
| `auto:fast` | lowest latency first — chat, autocomplete |
| `auto:long` | largest context windows first |
| `auto:vision` | models that read images |
| `auto:reasoning` | thinking / reasoning models first |
| `auto:spread` | rotate across providers to stretch free quotas |
| `auto:fusion` | asks **3 different models**, then merges the best answer |
| `deepseek-v4-flash` | that model, on whichever provider serves it for free (falls back to `auto`) |
| `groq-cloud/openai/gpt-oss-120b` | this provider + model first (falls back to `auto`) |
| `chain:mycode` | **your own fallback chain**: these models in exactly this order (see below) |

A specific model or `provider/model` is a **preference, not a guarantee**: if it is rate-limited, down or fails before any text is sent, the router answers with another free model so your app keeps working. The dashboard’s *Recent requests* table shows which model actually answered (“Answered by”). To get an error instead of a substitute, turn off *“If the exact model asked for is unavailable, use another free model”* in Settings (`"fallback_to_auto": false` in `~/.free-llm/config.json`). As with any streaming API, check the final event (`response.completed` or `response.failed`), not only the HTTP 200 that opens the stream.

Unknown names (`claude-sonnet-4-5`, `gpt-5-codex`…) are mapped to a sensible profile, so tools work out of the box. You can change the mapping in Settings.

### Your own fallback chains

Prefer to decide the order yourself? Name a chain and use it as the model:

```bash
free-llm chain add mycode groq-cloud/openai/gpt-oss-120b cerebras/qwen-3-coder-480b openrouter/qwen/qwen3-coder:free
free-llm chain list          # each model with its status right now (ready, busy, no key, retired…)
free-llm chain rm mycode
```

Then send `chain:mycode` as the model name (or `auto:mycode`, as long as no built-in profile has that name: `auto:coding` stays the built-in one). The router tries the models strictly in that order, then, when all of them are busy, falls back to normal routing. Add `--no-fallback` to get an error instead (or `"chain_fallback": false` for every chain). Chains can also be edited in the dashboard (*Settings → Fallback chains*) or in `~/.free-llm/config.json`:

```json
"chains": {
  "mycode": ["groq-cloud/openai/gpt-oss-120b", "cerebras/qwen-3-coder-480b"],
  "strict": { "models": ["mistral-ai/devstral-2"], "fallback": false }
}
```

---

## What's inside

**APIs it speaks** — so almost every tool just works:

| Surface | Endpoint | Used by |
|:---|:---|:---|
| OpenAI Chat Completions | `/v1/chat/completions` | OpenAI SDKs, Cursor, Cline, Continue, Open WebUI, LangChain… |
| OpenAI Responses | `/v1/responses` | Codex CLI (incl. custom tools like `apply_patch`) |
| Anthropic Messages | `/v1/messages` (+ `count_tokens`) | Claude Code, Anthropic SDKs |
| Ollama | `/api/chat`, `/api/generate`, `/api/tags`… | Zed, JetBrains, Open WebUI, Obsidian plugins |
| Embeddings | `/v1/embeddings` | RAG, search |
| Legacy completions | `/v1/completions` | editor autocomplete |
| MCP server | `/mcp` | give Claude Code / Cursor / ChatGPT free models as a tool (`ask_free_model`, `second_opinion`) |

`GET /v1/models?ready=1` lists only the models that can answer right now (key present, not rate-limited, not cooling down). Every model carries what is known about it: `capabilities.tools` / `vision` / `reasoning` (`true`, `false`, or `null` when not known yet; tool support is learned from real tool calls), `context_length` and `max_output_tokens`. Add `all=1` for one entry per `provider/model`.

**Routing that survives free tiers**

- Instant failover on rate limits, quota exhaustion, server errors, timeouts, empty answers and silent providers (first-token timeout) — before your app sees anything.
- Reads `Retry-After` and `x-ratelimit-*` headers to stop *before* hitting a limit; tells per-minute limits from daily quotas.
- Bad keys are detected and parked; several keys per provider are rotated.
- Learns each model's real speed, reliability, max output and context — and its tool-calling / image support.
- Long requests: when a provider says a request is too large, the router retries once with a smaller `max_tokens` if the prompt fits, and otherwise remembers that size for that key (free tiers such as Groq's cap one request far below the model's context window), so the next long request goes straight to a model that can take it.
- Sticky conversations: a chat stays on the same model (consistent style, better caching).
- Five strategies: balanced, smart, fast, spread, or your own order — plus named fallback chains (`chain:<name>`).
- Retired models are dropped automatically: when the live catalog stops listing a model as free, the router stops using it, even if an older cached catalog still lists it (and picks it up again if it comes back). The dashboard shows it as *retired*. A model the provider itself has shut down (`410`, "model deprecated") is parked at once, without waiting for the catalog.
- Optional outgoing proxy, HTTP(S) or SOCKS5, for all providers or per provider (see the FAQ).

**Saves your free context**

- Coding agents send whole build logs and test runs back as tool results. Outputs above 24 KB keep their first and last 8 KB with a clear `[… N lines trimmed by Free-LLM Router …]` marker (twice as much room for the latest turn), ANSI colour codes are removed and repeated lines collapsed. Only tool results are touched, never what you typed. Saved bytes appear in *Activity*. Turn it off or change the limit in Settings (`"trim_tool_outputs": { "enabled": false }`).
- `free-llm usage` and the dashboard show tokens and requests per provider and model per day, and today's use and pace against each free tier's published daily limit.

**Compatibility fixes you don't have to think about**

- Translates tool calling between Anthropic, OpenAI-Responses and OpenAI-Chat formats, including streaming.
- Rescues tool calls that weaker models write as plain text (`<tool_call>{…}</tool_call>`).
- Moves `<think>…</think>` reasoning out of the visible answer.
- Retries with simpler parameters when a provider rejects an optional one; adapts `max_tokens` to each model's real limit.
- Provider quirks handled: Mistral's tool-call ids, Gemini's JSON-schema subset, Cloudflare account ids, OpenRouter attribution…

**Dashboard** at `http://localhost:4000` — add and test keys, see which models are ready, chat playground, live activity with every switch the router made, copy-paste recipes for each tool, settings. Available in English, French, Spanish, Chinese (simplified and traditional), Japanese and Korean ([add yours](public/i18n/README.md)).

**Command line** — `free-llm help`:

```
free-llm                     guided setup the first time, then start
free-llm start --daemon      run in the background      free-llm stop
free-llm service install     start automatically at login (systemd / launchd / Windows)
free-llm status | doctor     health check and diagnostics
free-llm chat "question"     ask from the terminal
free-llm models | providers  what you can use, where to get more
free-llm models --ready      only the models that can answer right now
free-llm status --json       same as JSON, for scripts (also: models, providers, usage, chain list)
free-llm chain add <name> <provider/model>…   your own fallback order → model chain:<name>
free-llm usage [--days 7]    tokens per provider and model, today vs free daily limits
free-llm proxy set socks5://127.0.0.1:1080 [--provider groq-cloud]   outgoing proxy
free-llm update              refresh the catalog now
free-llm upgrade             install the newest router version (keys and settings are kept)
free-llm completion bash     tab completion (also zsh, fish): source <(free-llm completion bash)
```

---

## FAQ

**Is it really free?** Yes. The router is MIT-licensed and has no paid tier. The models are the providers' own free plans — the router doesn't resell anything and never sees your traffic.

**Do I need keys?** For real work, yes: the router uses *your* free accounts. 2–3 free keys take about a minute each, most without a credit card, and `free-llm providers` shows where to get them. With no key at all, the router falls back to "guest mode" whenever the catalog lists a provider that answers without an account (a few models, tightly limited) — enough to see it work.

**Is it as good as Claude or GPT-5?** Free models are very good today (DeepSeek V4, Kimi K2, GLM-5, Qwen 3.x, Gemini Flash, gpt-oss…), but they are not the paid frontier models. For many tasks you won't notice; for the hardest ones, `auto:smart` and `auto:fusion` help.

**Where do my keys go?** Into `~/.free-llm/config.json`, encrypted with a key stored next to it (`master.key`, or `FREE_LLM_MASTER_KEY`). Requests go directly from your computer to each provider.

**What leaves my computer?** Your requests (to the provider that answers them) and one download of the public catalog every few hours (it says which router version, system family, Node.js major and install method asked, and nothing else). No telemetry, no account.

**Installed it on a server or a machine you reach over SSH?** The dashboard only answers on that machine by default. Open a tunnel from your own computer, `ssh -L 4000:127.0.0.1:4000 you@server`, then browse to http://localhost:4000 (the router prints this command for you when it starts in an SSH session).

**Can I share it on my network / a server?** `free-llm start --host 0.0.0.0` — every request then needs the router key, and the dashboard asks for it. Needed for Cursor, which calls custom endpoints from its own servers.

**Terms of service?** Each provider's free plan has its own rules (personal use, rate limits, data use). The router only uses *your* keys at *your* request — read the terms of the providers you sign up for. Don't use it to dodge limits on a single account with fake identities.

**Can it go through a proxy?** Yes, with no extra software: HTTP(S) proxies (CONNECT tunnels) and SOCKS5 (no auth or user/password, DNS resolved by the proxy). Set one for every provider (`free-llm proxy set http://proxy.local:3128`, `"proxy"` in the config, *Settings → Outgoing proxy*, or the `FREE_LLM_PROXY` environment variable), or per provider (`free-llm proxy set socks5://user:pass@host:1080 --provider groq-cloud`; `direct` makes one provider skip the proxy). The catalog download uses the global proxy too. Passwords are never shown back in the dashboard.

**Does the router change my prompts?** Only very long tool outputs (over 24 KB by default), which are shortened as described in *What's inside*; your own messages and the system prompt are sent as they are. Turn it off in Settings if you need byte-exact tool results.

**How close am I to a provider's daily limit?** `free-llm usage` (or the *Activity* page) shows today's requests and tokens per provider against the daily limit published on free-llm.com, and the pace you are on. Those limits are estimates: providers count in their own way, and the router switches to another provider anyway when one runs out.

**A model I used is gone. Why?** When a free tier ends or a model stops being free, free-llm.com removes it from the catalog the same day, and the router stops sending requests to it. It appears as *retired* in the dashboard (and in `free-llm chain list` if one of your chains names it).

**"All free models failed" on long requests only?** The error lists what was tried and why the other models were not (`Not tried: …`: cooling down after a quota, no tool calling, too small for this request…). Free tiers often cap one request well below the model's context window (Groq's free plan: 8,000 tokens per minute, prompt plus `max_tokens`), so coding agents with big contexts depend on large-window models (Gemini, OpenRouter and Kilo free models…); when those are on cooldown, wait for their limits to reset, start a new or compacted conversation, or add another provider with a large window. *Clear cooldowns* in the dashboard forgets what was learned.

**Does it work offline / with local models?** The catalog also lists local tools (Ollama, LM Studio…); the router itself focuses on hosted free APIs. You can run both side by side.

---

## For developers

```
router/
  bin/free-llm.js         CLI
  src/server.js           HTTP surfaces + admin API
  src/router.js           selection, failover, fusion, cache, logs
  src/upstream.js         provider calls, quirks, stream parsing, error classification
  src/adapters/           anthropic.js · responses.js · openai.js · ollama.js
  src/state.js            health, cooldowns, learned limits, stats (~/.free-llm/state.json)
  src/catalog.js          live catalog + quality priors
  src/setup.js            agent configuration
  src/trim.js             tool-output trimming
  src/proxy.js            HTTP(S) / SOCKS5 proxy support (no dependencies)
  src/usage.js            usage and daily-limit report
  public/dashboard.html   the dashboard (no build step)
  public/i18n/            dashboard translations, one JSON file per language
  test/                   npm test (router, features, filters, completion and i18n tests)
```

Environment: `FREE_LLM_HOME`, `FREE_LLM_PORT`, `FREE_LLM_HOST`, `FREE_LLM_API_KEY`, `FREE_LLM_MASTER_KEY`, `FREE_LLM_PROXY`. Keys can also come from `GROQ_API_KEY`, `GEMINI_API_KEY`, `MISTRAL_API_KEY`, `OPENROUTER_API_KEY`… or `FREE_LLM_KEY_<PROVIDER_SLUG>`.

The catalog format is public: [free-llm.com/catalog.json](https://free-llm.com/catalog.json). Found a new free provider or a wrong limit? [Submit it on free-llm.com](https://free-llm.com/submit) — once checked, it reaches every router the same day.

---

## 🙌 Help build the router

The router is small (plain Node.js, no dependencies, no build step) and easy to get into: clone, `npm test`, and you have a working copy with a mock provider, no API key needed.

**Good places to start**
- 🟢 [`good first issue`](https://github.com/nejib1/Free-LLM/labels/good%20first%20issue): small, well-scoped tasks with pointers to the code
- 🙋 [`help wanted`](https://github.com/nejib1/Free-LLM/labels/help%20wanted): bigger pieces we'd love a hand with
- 🧩 A setup recipe for your favourite tool, a provider quirk you hit, a dashboard improvement, a translation, a test for an untested file: all welcome, no need to ask first for small things

**What you get:** your name and avatar below and in [CONTRIBUTORS.md](../CONTRIBUTORS.md), a mention in the [release notes](../CHANGELOG.md) of the version that ships your change, and your commits kept under your name when the pull request is merged.

### Router contributors

<!--ROUTERCONTRIB:START-->
<table>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/octo-patch"><img src="https://avatars.githubusercontent.com/u/266937838?v=4&s=80" width="64" height="64" alt="octo-patch"><br><sub><b>octo-patch</b></sub></a><br><sub title="MiniMax-M3.1-Flash in auto:reasoning routes, with a regression test, MiniMax M4 recognized as an always-thinking model">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/40">#40</a> <a href="https://github.com/nejib1/Free-LLM/issues/68">#68</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/tridev-tej"><img src="https://avatars.githubusercontent.com/u/188414140?v=4&s=80" width="64" height="64" alt="tridev-tej"><br><sub><b>tridev-tej</b></sub></a><br><sub title="--json output for status, models and providers, with a CLI test">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/43">#43</a> <a href="https://github.com/nejib1/Free-LLM/issues/45">#45</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/pvnpll"><img src="https://avatars.githubusercontent.com/u/279043762?v=4&s=80" width="64" height="64" alt="pvnpll"><br><sub><b>pvnpll</b></sub></a><br><sub title="SSH tunnel tip in doctor, status and dashboard, Corrected AxForge">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/46">#46</a> <a href="https://github.com/nejib1/Free-LLM/issues/50">#50</a> <a href="https://github.com/nejib1/Free-LLM/issues/67">#67</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/geoff-jiang"><img src="https://avatars.githubusercontent.com/u/133423015?v=4&s=80" width="64" height="64" alt="geoff-jiang"><br><sub><b>geoff-jiang</b></sub></a><br><sub title="Router tests run on every pull request">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/91">#91</a></sub></td></tr>
</table>
<!--ROUTERCONTRIB:END-->

See [CONTRIBUTING.md](../CONTRIBUTING.md#5-improve-free-llm-router) for the details.
