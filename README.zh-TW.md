<h1 align="center">Free-LLM — 所有免費 LLM API，一次查齊</h1>
<!--STATS:START-->
  <p align="center"><strong>來自 98 個提供商的 610+ 個免費 LLM 模型</strong> — 幾秒鐘內發現、比較並設定免費模型，另有 9 款本機/自架工具可無限私密使用。</p>
<!--STATS:END-->

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><strong>🌐 線上目錄：free-llm.com</strong></a> ·
  <a href="https://free-llm.com/models" target="_blank" rel="noopener">免費模型</a> ·
  <a href="https://free-llm.com/new-free-models" target="_blank" rel="noopener">本月新增</a> ·
  <a href="https://free-llm.com/router" target="_blank" rel="noopener">⚡ Router</a> ·
  <a href="https://free-llm.com/integrations" target="_blank" rel="noopener">工具整合</a> ·
  <a href="https://free-llm.com/guides" target="_blank" rel="noopener">指南</a> ·
  <a href="https://free-llm.com/changelog" target="_blank" rel="noopener">更新紀錄</a> ·
  <a href="https://free-llm.com/submit" target="_blank" rel="noopener">提交提供商</a>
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
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-home.webp" width="900" alt="free-llm.com：免費 LLM API 目錄，含限額、是否需要信用卡與每日實測"></a>
</p>

免費 LLM API 每週都在變：模型下架、免費方案開始要求綁卡、試用悄悄結束。本儲存庫把這些變化全部記錄下來。下面的每張表格都**每晚依據 [free-llm.com](https://free-llm.com) 的資料庫自動重建**，每個提供商都對照其官方價格頁、文件或公開模型清單核實過。你在這裡看到的，就是今天真正能用的。

- 🔎 **查找**：哪些提供商免費、免費哪些模型、限制是多少
- 💳 **看清門檻**：每一項都標明是否需要信用卡、手機號碼、電子信箱，或什麼都不需要
- ⚡ **直接上手**：Base URL、每個提供商的可執行程式碼，以及 Claude Code、Codex、Cursor、OpenCode 的設定
- 🔁 **不再碰壁**：[Free-LLM Router](#-free-llm-router把許多小額免費方案合成一個大的) 把你所有的免費金鑰匯集到一個位址
- 🤖 **接入你的技術堆疊**：[15 個框架的入門範例](code-examples/frameworks/)（LangChain、CrewAI、Vercel AI SDK、n8n…）、給 Claude 等代理用的 [Agent Skill](skills/free-llm-apis/SKILL.md)，以及[完整資料集 JSON](data/providers.json)
- 🧩 **直接拿來用**：[10 個免費 AI 應用](apps/)，每個只有一個短檔案（PDF 問答、聯網研究助理、Telegram 機器人、程式碼審查、YouTube 摘要、語音筆記…）
- 📡 **今天還能用嗎**：每天實測每個服務商，見 [STATUS.md](STATUS.md) 或 [free-llm.com/status](https://free-llm.com/status)

> ⭐ **如果這份清單幫你節省了時間，請給倉庫點個 Star。** 這是其他開發者發現它的方式，也讓這份清單得以持續維護。

<details>
<summary><strong>目錄</strong></summary>

- [🚀 從這裡開始：目前最佳免費選擇](#-從這裡開始目前最佳免費選擇)
- [🧠 提供商最多的免費模型](#-提供商最多的免費模型)
- [📰 最近更新](#-最近更新)
- [⚡ Free-LLM Router：把許多小額免費方案合成一個大的](#-free-llm-router把許多小額免費方案合成一個大的)
- [快速開始：30 秒送出第一個請求](#快速開始30-秒送出第一個請求)
- [用免費模型驅動程式設計助手](#用免費模型驅動程式設計助手)
- [提供商目錄](#提供商目錄)
- [速查表：Base URL 與 API Key](#速查表base-url-與-api-key)
- [我們如何確保正確](#我們如何確保正確)
- [常見問題](#常見問題)
- [指南](#指南)
- [程式碼範例](#程式碼範例)
- [🤖 給 AI 代理和應用：Agent Skill 與 JSON 資料源](#-給-ai-代理和應用agent-skill-與-json-資料源)
- [參與貢獻](#參與貢獻)
- [🙌 貢獻者](#-貢獻者)
- [連結與支援](#連結與支援)

</details>

---

## 🚀 從這裡開始：目前最佳免費選擇

不知道從哪裡開始？每種常見需求提供一個好選擇。各列來自即時資料：如果某個提供商不再免費，下一次夜間同步時會自動換成次佳選項。

<!--TOPPICKS:START-->
| 你的需求 | 推薦 | 免費額度 | 免費模型 |
|:---|:---|:---|:---|
| 綜合最佳（長上下文、圖像） | **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 免綁卡</sub> | ⏱️ 因模型而異（各模型限制現僅在 AI Studio 內顯示）<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 H…<br><sub>[詳情 →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite |
| 回應最快 | **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 免綁卡</sub> | ⏱️ chat 模型與 Whisper 10 RPM；多數 chat 模型 8K TPM<br>📅 gpt-oss / Qwen 每個模型 100 請求/天及 200K tokens/天 | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
| 一把金鑰用眾多免費模型 | **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 免綁卡</sub> | ⏱️ 20 請求/分鐘<br>📅 50 請求/天（儲值 $10 後最多 1000） | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3 |
| 大型開源模型（GLM、Kimi、Nemotron） | **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 手機驗證</sub> | ⏱️ 約 40 RPM（因模型而異，未公布） | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro |
| 免註冊直接試用 | **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 免綁卡</sub> | ⏱️ 免費模型每 IP 每小時 200 次請求（允許匿名使用）<br>📅 僅限預設免費模型 | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B |
| Claude Code（原生 Anthropic 端點） | **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 約 1 請求/秒（Flash 模型）<br>📅 約 1,000 請求/天（Flash 層級） | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| 一個免費方案涵蓋文字、圖像與語音 | **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 免綁卡</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 o…<br>📅 每天 10,000 neurons<br><sub>[詳情 →](https://free-llm.com/provider/cloudflare-workers-ai)</sub> | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| 歐盟境內託管 | **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 每 IP 每模型 2 RPM（匿名，免費）；使用 key 時 400 RPM（按量付費） | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| 無限且私密（在你的電腦上執行） | **[Ollama](https://free-llm.com/provider/ollama)**<br><sub>🟢 免綁卡</sub> | 無限制：取決於你的硬體 | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
<!--TOPPICKS:END-->

**註冊要求圖例：** 🟢 免綁卡 · ✉️ 信箱註冊 · 📱 手機驗證 · 💳 需綁卡（通常不扣款）

---

## 🧠 提供商最多的免費模型

同一個開源模型往往在多個提供商都免費。如果其中一家限流或下架了該模型，換一家即可。🟢 = 該提供商免綁卡。

<!--TOPMODELS:START-->
| 模型 | 免費提供商數 | 推薦入口 | 上下文 |
|:---|:---|:---|:---|
| **[GLM 5.3 Flash](https://free-llm.com/free-models/glm-5.3-flash)** | 18 家 | [OrcaRouter](https://free-llm.com/provider/orcarouter) 🟢 · [Pollinations.ai](https://free-llm.com/provider/pollinations-ai) 🟢 · [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)<br><sub>[全部 18 家 →](https://free-llm.com/free-models/glm-5.3-flash)</sub> | 1M |
| **[DeepSeek V4.1 Flash](https://free-llm.com/free-models/deepseek-v4.1-flash)** | 16 家 | [Vaaya](https://free-llm.com/provider/vaaya) 🟢 · [dl.new](https://free-llm.com/provider/dl-new) 🟢 · [AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)<br><sub>[全部 16 家 →](https://free-llm.com/free-models/deepseek-v4.1-flash)</sub> | 1M |
| **[GPT-OSS 120B](https://free-llm.com/free-models/gpt-oss-120b)** | 16 家 | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [Vaaya](https://free-llm.com/provider/vaaya) 🟢<br><sub>[全部 16 家 →](https://free-llm.com/free-models/gpt-oss-120b)</sub> | 131K |
| **[Gemma 4 26B A4B IT](https://free-llm.com/free-models/gemma-4-26b)** | 14 家 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Google AI Studio](https://free-llm.com/provider/google-ai-studio) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢<br><sub>[全部 14 家 →](https://free-llm.com/free-models/gemma-4-26b)</sub> | 262K |
| **[GLM 5.3](https://free-llm.com/free-models/glm-5.3)** | 13 家 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [SenseNova (SenseTime)](https://free-llm.com/provider/sensenova) · [Heli](https://free-llm.com/provider/heli)<br><sub>[全部 13 家 →](https://free-llm.com/free-models/glm-5.3)</sub> | 1.05M |
| **[Gemma 4 31B IT](https://free-llm.com/free-models/gemma-4-31b)** | 13 家 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Google AI Studio](https://free-llm.com/provider/google-ai-studio) 🟢 · [Requesty](https://free-llm.com/provider/requesty) 🟢<br><sub>[全部 13 家 →](https://free-llm.com/free-models/gemma-4-31b)</sub> | 262K |
| **[Qwen3.8 27B](https://free-llm.com/free-models/qwen3.8-27b)** | 12 家 | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)<br><sub>[全部 12 家 →](https://free-llm.com/free-models/qwen3.8-27b)</sub> | 131K |
| **[DeepSeek V4.1 Flash 1214](https://free-llm.com/free-models/deepseek-v4.1-flash-1214)** | 9 家 | [OrcaRouter](https://free-llm.com/provider/orcarouter) 🟢 · [AI API](https://free-llm.com/provider/ai-api) 🟢 · [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)<br><sub>[全部 9 家 →](https://free-llm.com/free-models/deepseek-v4.1-flash-1214)</sub> | 1M |
| **[GLM 4.7 Flash](https://free-llm.com/free-models/glm-4.7-flash)** | 9 家 | [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [AI API](https://free-llm.com/provider/ai-api) 🟢 · [Z.AI (GLM)](https://free-llm.com/provider/z-ai)<br><sub>[全部 9 家 →](https://free-llm.com/free-models/glm-4.7-flash)</sub> | 131K |
| **[GPT-OSS 20B](https://free-llm.com/free-models/gpt-oss-20b)** | 7 家 | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [Vaaya](https://free-llm.com/provider/vaaya) 🟢<br><sub>[全部 7 家 →](https://free-llm.com/free-models/gpt-oss-20b)</sub> | 131K |
| **[Kimi K3.1 Pro](https://free-llm.com/free-models/kimi-k3.1-pro)** | 7 家 | [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim) · [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs) · [ModelScope](https://free-llm.com/provider/modelscope)<br><sub>[全部 7 家 →](https://free-llm.com/free-models/kimi-k3.1-pro)</sub> | 1M |
| **[Nemotron 3.5 Super VL](https://free-llm.com/free-models/nemotron-3.5-super-vl)** | 7 家 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway) 🟢 · [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)<br><sub>[全部 7 家 →](https://free-llm.com/free-models/nemotron-3.5-super-vl)</sub> | 1M |
<!--TOPMODELS:END-->

**→ 全部免費模型，可依名稱、上下文長度與視覺能力搜尋：[free-llm.com/models](https://free-llm.com/models)**

---

## 📰 最近更新

<!--WHATSNEW:START-->
- `2027-01-01` ⛔ **[DropRouter](https://free-llm.com/provider/droprouter)** — 免費額度已結束
- `2027-01-01` ⛔ **[Runcrate](https://free-llm.com/provider/runcrate)** — 免費額度已結束
- `2027-01-01` 🆕 **[AI API](https://free-llm.com/provider/ai-api)** — 新增免費服務商
- `2027-01-01` 🆕 **[UncensoredAI](https://free-llm.com/provider/uncensoredai)** — 新增免費服務商
- `2027-01-01` 🆕 **[OpenCSG](https://free-llm.com/provider/opencsg)** — 新增免費服務商
- `2027-01-01` 🆕 **[Adaption](https://free-llm.com/provider/adaption-labs)** — 新增免費服務商
- `2027-01-01` 🆕 **[TokenRouter](https://free-llm.com/provider/tokenrouter)** — 新增免費服務商
- `2026-12-31` ⛔ **[SuperToken](https://free-llm.com/provider/supertoken)** — 免費額度已結束
- `2026-12-31` ⛔ **[Inferaft](https://free-llm.com/provider/inferaft)** — 免費額度已結束
- `2026-12-31` 🆕 **[Reflection AI](https://free-llm.com/provider/reflection-ai)** — 新增免費服務商
- `2026-12-31` 🆕 **[LG EXAONE](https://free-llm.com/provider/lg-exaone)** — 新增免費服務商
- `2026-12-31` 🆕 **[NexRoute](https://free-llm.com/provider/nexroute)** — 新增免費服務商

**→ 完整記錄: [FREE-TIER-CHANGELOG.md](FREE-TIER-CHANGELOG.md) · [free-llm.com/changelog](https://free-llm.com/changelog) · [RSS](https://free-llm.com/changelog-feed)**
<!--WHATSNEW:END-->

---

## ⚡ Free-LLM Router：把許多小額免費方案合成一個大的

上面每個提供商都只給一個*小*的免費方案，各有各的金鑰與限制。Router 把它們疊加起來：你的應用程式或程式設計代理只需連到你電腦上的**一個** OpenAI / Anthropic 相容位址，每個請求都會送往此刻可用的免費模型。某家忙碌或額度用完時，下一家立即接手。

```bash
irm https://free-llm.com/install.ps1 | iex        # Windows（PowerShell）
curl -fsSL https://free-llm.com/install.sh | sh    # macOS / Linux
# 不需安裝 Node.js，不需管理員權限；已有 Node.js 18+ 也可用：npm install -g github:nejib1/Free-LLM
free-llm                                # 引導式設定，接著開啟 http://localhost:4000
free-llm setup claude                   # 讓 Claude Code 使用免費模型（也支援 codex、opencode、aider）
```

<p align="center"><a href="router/README.md"><img src="router/docs/dashboard.png" width="760" alt="Free-LLM Router dashboard"></a></p>

- **試用不必註冊任何東西**：不需帳號、不需信用卡；只要還有提供商支援免帳號存取（見 [free-llm.com/router](https://free-llm.com/router)），完全不需要 API 金鑰也能用。免費金鑰只是讓它更快。
- **一個位址，所有免費金鑰**：支援 OpenAI、Anthropic Messages、Codex Responses、Ollama 與 MCP 介面
- **自動更新**：提供商清單當天跟隨 free-llm.com 更新，失效的方案會自動移除
- **本機且私密**：在你的電腦上執行，金鑰加密儲存，只傳送給對應的提供商；不需帳號、無遙測、零相依套件

**→ [運作原理](router/README.md)** · [free-llm.com/router](https://free-llm.com/router) · [版本說明](CHANGELOG.md)

---

## 快速開始：30 秒送出第一個請求

大多數提供商都提供 **OpenAI 相容端點**，所以任何接受 Base URL 與 API Key 的 SDK 或工具都能用：替換這兩個值即可，程式碼不必改。範例使用 Groq（免綁卡，每個模型每分鐘 10 次、每天 100 次請求），請先[取得金鑰](https://console.groq.com/keys)。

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
    messages=[{"role": "user", "content": "用一句話解釋什麼是速率限制。"}],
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
  messages: [{ role: "user", content: "用一句話解釋什麼是速率限制。" }],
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

**更換提供商** = 修改 `base_url`、金鑰與模型 ID，三者都在[速查表](#速查表base-url-與-api-key)與各提供商頁面上。收到 HTTP `429` 代表達到免費上限：等待時間視窗重置，或切換到其他提供商（[指南](https://free-llm.com/guides/free-llm-fallback-system)），或交給 [Router](#-free-llm-router把許多小額免費方案合成一個大的) 自動處理。

---

## 用免費模型驅動程式設計助手

| 工具 | 方法 | 指南 |
|:---|:---|:---|
| **Claude Code** | 需要 Anthropic Messages API：使用有原生 Anthropic 端點的提供商（OpenRouter、Z.AI、FreeInference、本機 Ollama）、LiteLLM 代理，或 `free-llm setup claude` | [`claude-code.md`](code-examples/claude-code.md) |
| **Codex CLI** | 在 `~/.codex/config.toml` 中新增提供商，並設定 `wire_api = "chat"` | [`codex.md`](code-examples/codex.md) |
| **Cursor** | Settings → Models → 覆寫 OpenAI Base URL，新增模型 ID | [`cursor.md`](code-examples/cursor.md) |
| **OpenCode** | 使用 `/connect`，或為每個提供商設定環境變數 | [`opencode.md`](code-examples/opencode.md) |

代理工作階段會連續送出大量請求，每分鐘 20–30 次的方案很快就會被限流。請選擇速度快的提供商（Groq、NVIDIA NIM），用 Router 分散負載，或執行本機模型。

---

## 提供商目錄

免費存取分為三類，因為它們隨時間變化的方式完全不同。每個提供商名稱都連到 free-llm.com 上的頁面，內含全部免費模型、確切限制、設定步驟與社群備註。

想要搜尋、篩選與排序？[線上目錄](https://free-llm.com)以卡片或表格呈現同一份資料，並每天實測每個供應商：

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-directory.webp" width="900" alt="free-llm.com provider table: sign-up, top model, free limits and live check"></a>
</p>

### ⚡ 永久免費額度

持續可用的免費存取，有速率限制；額度不會用完，而是定期重置。

<!--TABLE:PERMANENT:START-->
| 提供商 · 註冊要求 | 免費額度與限制 | 主要模型 |
|:---|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 免綁卡</sub> | ⏱️ 因模型而異（各模型限制現僅在 AI Studio 內顯示）<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 Hydrogen, Gemini 3.x Flash…<br>🗓️ 完全免費<br><sub>[詳情 →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite, Gemini 3.5 Flash-Lite |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 免綁卡</sub> | ⏱️ chat 模型與 Whisper 10 RPM；多數 chat 模型 8K TPM<br>📅 gpt-oss / Qwen 每個模型 100 請求/天及 200K tokens/天<br>🗓️ 永久免費 | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B, Whisper Large v3 |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 手機驗證</sub> | ⏱️ 約 40 RPM（因模型而異，未公布） | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro, Nemotron 3 Nano Omni 30B (reasoning) |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 免綁卡</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 on embeddings<br>📅 每天 10,000 neurons<br>🗓️ 約 300,000 neurons/月 | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GLM 4.7 Flash |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 免綁卡</sub> | ⏱️ 20 請求/分鐘<br>📅 1,000 API 呼叫/月（試用 key）<br>🗓️ 1,000 API 呼叫/月（試用 key，非商業） | Command A (111B), Command A Vision, Command A Reasoning, Command R+ (08-2024) |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 約 1 請求/秒（Flash 模型）<br>📅 約 1,000 請求/天（Flash 層級）<br>🗓️ 免費層級持續提供，可能變更 | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 免綁卡</sub> | ⏱️ 免費模型每 IP 每小時 200 次請求（允許匿名使用）<br>📅 僅限預設免費模型<br>🗓️ 免費方案，永不過期 | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B, Particle-1 |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 每 IP 每模型 2 RPM（匿名，免費）；使用 key 時 400 RPM（按量付費）<br>🗓️ No monthly cap on anonymous access | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GPT OSS 20B |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 手機驗證</sub> | ⏱️ 併發數依平台負載動態限制<br>📅 200 Magicubes per day at login, +50 with a linked Alibaba Cloud account; about 0.5, 1 or 2 per…<br>🗓️ 免費，無需計費<br><sub>[詳情 →](https://free-llm.com/provider/modelscope)</sub> | DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash, DeepSeek V4.1 Flash (1214), Qwen3.8 27B |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 未公布（「慷慨配額」；限流時回傳 HTTP 429）<br>📅 未公布每日上限 | DeepSeek V4 Flash, Qwen3.6 35B A3B, BGE-M3 (embeddings) |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 手機驗證</sub> | ⏱️ 免費模型的固定限制，登入後在主控台顯示<br>📅 未在公開網站公布<br>🗓️ 身分驗證後可使用免費模型 | Qwen3.5 4B, GLM-Z1 9B, Qwen2.5 7B Instruct, GLM-4 9B 0414 |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 手機驗證</sub> | ⏱️ 免費 Flash 模型併發較低（據報告 GLM-4.7-Flash 為 1 併發請求） | GLM-4.7-Flash, GLM-4.5-Flash, GLM-4-Flash-250414, GLM-4.6V-Flash (vision) |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 免綁卡</sub> | ⏱️ 需要 API 金鑰（已移除匿名存取）；無需卡片<br>📅 免費用量由儀表板賺取的 Quest Pollen 支付<br>🗓️ 免費用量由儀表板賺取的 Quest Pollen 支付 | GLM 5.3 Flash, GPT-OSS 20B, DeepSeek V4.1 Flash 1017, Kimi K2.6 |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 免綁卡</sub> | ⏱️ 30 requests per minute<br>📅 200,000 tokens per day, shared across free models<br>🗓️ No separate monthly limit stated | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 26B, GPT-OSS 20B |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 免綁卡</sub> | ⏱️ 基於佇列；匿名請求優先級最低，註冊使用者可透過 kudos 獲得優先權<br>📅 無固定上限（志工容量） | Qwen3.8 Flash Next, L3 8B Stheno v3.2, Llama 3.2 3B Instruct |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 免綁卡</sub> | ⏱️ 30 requests/min and 4 concurrent requests per key (provider-stated) | Qwen3 14B, Qwen3 32B FP8, Qwen2.5 14B Instruct |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 免綁卡</sub> | ⏱️ 30 RPM<br>📅 500 requests/day（2026年11月2日起建立的帳號約100/day）<br>🗓️ 免費方案，無需信用卡，2個API keys | plugsky-micro, plugsky-lite |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ :free 模型 5 RPM<br>📅 每天 200 次請求<br>🗓️ Starter 方案免費，共用佇列 | Gemma 4 26B A4B IT ChimeraX (free), Gemma 4 26B A4B IT Darksoul (free), Gemma 4 26B A4B IT Luminous (free), Gemma 4 26B A4B IT Moonlight (free) |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 基準速率限制（未公布數值） | MiniMax M3, MiniMax M2.5, Nemotron 3 Ultra, Auto router |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 每使用者 10 請求/分鐘（可申請提升：sealion@aisingapore.org） | Qwen SEA-LION v4.5 27B Instruct, Llama SEA-LION v3.5 70B Reasoning, Qwen SEA-LION v5 27B, SEA-Guard (safety) |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 據第三方列表，每帳戶約 30 RPM（影片 2 RPM） | Agnes 3.0 Flash, Agnes Video 2.5 Flash (video), Agnes Image 2.1 Flash (image), Agnes Image 2.5 Flash (image) |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 每秒 5 次請求、200 RPM（文字模型）；OCR 為 20 RPM<br>📅 未公布每日上限 | Typhoon 2.5 30B A3B Instruct, Typhoon OCR 1.5, Typhoon ASR Realtime (speech to text) |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ Not published; can vary by account<br>🗓️ No subscription fee | DeepSeek V4.1 Flash 1214 (free), Nemotron 3 Nano Omni 30B (free) |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 60 requests/min and 5 concurrent requests per end user<br>📅 1,000 requests per end user per UTC day<br>🗓️ $0 managed tier; workspace-level circuit breakers also apply | Kado Standard (DeepSeek-V4.1-Flash-1017) |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ Requests and tokens per minute, shown only in the console<br>🗓️ Free for a limited time (30 days' notice promised before fees) | Raon-1 Mini |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ 信箱註冊</sub> | ⏱️ 按組織、按模型 RPM/TPM（僅在主控台顯示數值） | Qwen3.5 4B (free) |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 手機驗證</sub> | ⏱️ 120,000 points per rolling 5 hours<br>📅 1,200,000 points per rolling week, plus a separate Flash-Lite pool (60,000 per 5 hours, 600,00…<br><sub>[詳情 →](https://free-llm.com/provider/sensenova)</sub> | SenseNova 6.8 Flash Lite, SenseNova 6.9 Flash, DeepSeek V4.1 Flash (1214), GLM-5.3 |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 手機驗證</sub> | ⏱️ HTTP 文件未公布<br>📅 未公布（Lite 免費） | Spark Lite |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 需綁卡</sub> | 📅 20,000 tokens a day<br>🗓️ 免費，無需計費 | Aion 2.0, Aion 3.0 Mini, Aion 3.5 Mini |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 需綁卡</sub> | ⏱️ 標準速率限制（未公布具體數值）<br>📅 僅免費模型（無月度贈金）<br>🗓️ $0 plan for the free models inside Hermes Agent | Upstage Solar Mini 4.5 |
<!--TABLE:PERMANENT:END-->

### 💰 可續期額度

每天或每月自動補充的免費額度（點數、token 或 neurons）。

<!--TABLE:RENEWABLE:START-->
| 提供商 · 註冊要求 | 免費額度與限制 | 主要模型 |
|:---|:---|:---|
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 免綁卡</sub> | 🎁 50 請求/天（儲值 $10 後最多 1000）<br>⏱️ 20 請求/分鐘 | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3, Nemotron 3.5 Super VL |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ 信箱註冊</sub> | 🎁 $5/月<br>⏱️ 每模型限額低於付費層級（超額回傳 429） | GPT-OSS 120B, GLM-4.7 Flash, Nemotron 3.5 Lightning (free), Llama 3.3 70B |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 免綁卡</sub> | 🎁 200 請求/天（新組織）/ 1,000/天（付費組織），免費模型共用<br>⏱️ 免費模型 20 RPM（付費組織 60 RPM） | Gemma 4 31B IT, Nemotron 3.5 Lightning 30B A3B, Nemotron 3 Nano Omni Reasoning, NVIDIA Nemotron 3 Ultra |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 免綁卡</sub> | 🎁 Daily budget shared by all accounts; when used up, free requests are refused until 00:00 UTC<br>⏱️ 20 requests per minute, 4 concurrent requests per account | gpt-oss-120b, Gemma 4 31B IT, DeepSeek V4.1 Flash 1214, GLM 4.7 Flash |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 免綁卡</sub> | — | MiniMax M3, MiniMax M2.7, DeepSeek Flash, DeepSeek V4 Pro |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 免綁卡</sub> | 🎁 50 text requests, 5 images and 3 videos per day<br>⏱️ Not published for the free tier | Gemma 4 31B IT, Qwen3.5 9B, Trinity Mini |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 免綁卡</sub> | 🎁 Not specified<br>⏱️ Not specified | Inola Decider Mini, Inola Resolver, Inola Cordon Mini |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 免綁卡</sub> | 🎁 20 requests and 10,000 tokens per account (60 requests and 30,000 tokens with Telegram linked)…<br>⏱️ 1 request per second per key, one request at a time<br><sub>[詳情 →](https://free-llm.com/provider/nexroute)</sub> | Granite 4.0 H Micro, BGE Base EN v1.5 |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 免綁卡</sub> | 🎁 50 requests/day without top-up, reset at 00:00 UTC<br>⏱️ 10 RPM without top-up | GLM 5.3 Flash (Free), DeepSeek V4.1 Flash 1214 (Free) |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 免綁卡</sub> | 🎁 No daily limit published<br>⏱️ No per-minute limit published; standard route (providers measured at 60 tok/s or more) | DeepSeek V4.1 Flash |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 免綁卡</sub> | 🎁 200 requests/day per person (3,000/day shared by all users), resets at 00:00 UTC<br>⏱️ 6 requests/minute, 2 concurrent per person | Qwen3 14B |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ 信箱註冊</sub> | 🎁 每帳戶 100 請求/天和 1M tokens/天（部分模型 500 RPD，例如 glm-4.7-flash-free、coding-minimax-m3-free）<br>⏱️ 多數 *-free 路由每帳戶 5 RPM | Gemma 4 26B A4B IT (free), Gemma 4 31B IT (free), GLM 5.3 (free), GLM 4.7 Flash (free) |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ 信箱註冊</sub> | 🎁 100 requests/day per account<br>⏱️ 10 requests/minute per account | Gemma 4 26B A4B, GLM 5.3, Gemma 4 31B, Nemotron 3.5 Super VL |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ 信箱註冊</sub> | 🎁 Tier 1：50-500 免費模型請求/天（因模型而異）<br>⏱️ Tier 1（免費）：20-200 RPM | GLM 4.7 Flash (needs a $1 deposit), Mistral Small 3.2 24B, L3 8B Stheno v3.2, Manta Pro 1.0 (needs a $1 deposit) |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ 信箱註冊</sub> | 🎁 No daily quota published<br>⏱️ Free models: 10 requests/minute, 1 or 2 at a time; not published for the trial credit | DeepSeek V4.1 Flash 1214, Kimi K3.1 Pro, MiniMax M3.1 Flash, Kimi K3.1 Pro Abliterated |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ 信箱註冊</sub> | 🎁 依模型的每日配額（例如 dated previews 上 200K tokens/天）<br>⏱️ 未公布；帳號前 24 小時配額較低 | DeepSeek V4.1 Flash, Nemotron 3.5 Super VL (free), Qwen3.8 Flash Next, Nemotron 3 Ultra 550B |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ 信箱註冊</sub> | 🎁 25 free calls a day in total<br>⏱️ Up to 20 calls/hour per model (each model shows its own limit); one free request at a time | Qwen3.5 0.8B, Qwen3.5 2B, Granite 3.3 2B, EmbeddingGemma 2 270M |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ 信箱註冊</sub> | 🎁 Large group 5 requests/day (20 after a top-up); small group 50 requests/day (1,000 after a top…<br>⏱️ Large-model group: 2 RPM; small-model group: 20 RPM<br><sub>[詳情 →](https://free-llm.com/provider/poixe-aipoixe-ai)</sub> | GPT OSS 120B, GPT OSS 20B, GPT-4o mini, GPT-4.1 mini |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ 信箱註冊</sub> | 🎁 5M tokens per day (claimed manually in the console); claude-fable-5.2 and glm-5.4 share 1M tok…<br>⏱️ 5 RPM, 5 concurrent requests<br><sub>[詳情 →](https://free-llm.com/provider/aethercomputee)</sub> | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.4, MiMo 2.6 Flash |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ 信箱註冊</sub> | 🎁 每天 60 個加權單位（有額度時 120），00:00 UTC 重置<br>⏱️ 10 RPM（有任何額度時 20 RPM），2 個並行請求 | Nemotron 3.5 Lightning (free), Glyph Cluster (stealth), DeepSeek Flash (free), Qwen3.7 Flash |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ 信箱註冊</sub> | 🎁 每個帳號 50 requests/day，免費模型共享，07:00 WIB 重置<br>⏱️ 5 requests/minute（免費模型） | Gemma 4 26B, GLM 4.7 Flash, SEA-LION 27B |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ 信箱註冊</sub> | 🎁 免費額度，按滾動 7 天週期重置<br>⏱️ 每帳戶每分鐘 60 次、每小時 1,800 次請求（每 IP 每分鐘 100 次、每小時 3,000 次） | DeepSeek V4.1 Flash, MiMo V2.6 Flash, TH-Rudder |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ 信箱註冊</sub> | 🎁 免費模型的每小時/每日請求和 token 配額（依帳號計算，未公布數值）<br>⏱️ 因帳戶而異（透過 GET /v1/rate-limit 讀取） | Llama 3.1 8B Free, Gemma E4B Free |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ 信箱註冊</sub> | 🎁 Not published; higher if you let LG use your data for training<br>⏱️ Not published: each answer gives your limits in its headers | K-EXAONE 2.5 |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ 信箱註冊</sub> | 🎁 每天重置（僅限 Flash 模型）<br>⏱️ 每日使用額度（數量未公布） | DeepSeek V4.1 Flash |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ 信箱註冊</sub> | 🎁 $1 免費額度，每 4 週刷新<br>⏱️ 1 併發請求（開放模型）；10 請求/秒（閉源模型） | See provider |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 手機驗證</sub> | 🎁 每日上限按 points（pts）計，依帳號；00:00 UTC+8 重置<br>⏱️ 每個帳號 20 RPM，每個 API key 30 RPM，每個 IP 120 RPM，每個 key 8 concurrent requests | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 手機驗證</sub> | 🎁 No daily limit published<br>⏱️ 網路限制（見 docs.gonkabroker.com Limits & Quotas） | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 手機驗證</sub> | 🎁 每使用者 100 免費呼叫/天（免費體驗存取 token） | GLM 5.3 Flash, DeepSeek V4 Flash 0731 |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 手機驗證</sub> | 🎁 1M tokens/day on DeepSeek V4.1 Flash, 4M on other chat models, per organization, reset at 00:0…<br>⏱️ 2.5 to 20 requests/minute depending on the model (2.5 on DeepSeek V4.1 Flash 1214)<br><sub>[詳情 →](https://free-llm.com/provider/munito-ai)</sub> | DeepSeek V4.1 Flash 1214 |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 需綁卡</sub> | 🎁 見供應商<br>⏱️ 120 calls/minute per key for each kind of call; 1 concurrent call on free accounts | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma 4 26B, Qwen3.8 27B |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 需綁卡</sub> | 🎁 每月 $5 免費額度（需綁定付款方式）<br>⏱️ Free 方案未公布（flex window 最寬鬆） | GLM 5.3 Flash, GLM 5.3, Gemma 4 31B IT, Kimi K3 |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 需綁卡</sub> | 🎁 300,000 tokens/月 + 20 CUH/月<br>⏱️ 約 2 請求/秒（Lite） | GPT-OSS 120B, Llama 3.3 70B Instruct, Mistral Small 3.1 24B, Granite 4 H Small |
| **[Modal](https://free-llm.com/provider/modal)**<br><sub>💳 需綁卡</sub> | 🎁 見供應商<br>⏱️ No per-token quota; Starter allows up to 10 concurrent GPUs | GPT-OSS 120B, Gemma 4 26B A4B IT, Qwen3.5 9B, Qwen3.6 27B |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 需綁卡</sub> | 🎁 Daily allowance shown in your account<br>⏱️ Requests and tokens per minute, shown in the headers of each answer | Beam 1.0 |
<!--TABLE:RENEWABLE:END-->

### 🎁 一次性試用額度

註冊時一次性發放的額度，用完即止。適合在付費前試用大型模型。

<!--TABLE:TRIAL:START-->
| 提供商 · 註冊要求 | 免費額度 | 主要模型 |
|:---|:---|:---|
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 需綁卡</sub> | 🎁 新增已驗證付款方式後 $5（30 天後過期）<br>⌛ 30 天 | GPT OSS 120B, Qwen 3.8 27B, Inkling 2 Small |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 需綁卡</sub> | 🎁 100 萬 tokens（+60 分鐘音訊轉錄），所有無伺服器模型<br>⌛ 一次性 | GPT-OSS 120B, DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash (1214), Gemma 4 26B A4B IT |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ 信箱註冊</sub> | 🎁 $1 starter credit for new accounts<br>⌛ 一次性 | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.3, Kimi K3.1 Pro |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ 信箱註冊</sub> | 🎁 ~1M tokens per model, 90 days (Singapore region; selected models, list last reduced Dec 23, 20…<br>⌛ 每模型一次性<br><sub>[詳情 →](https://free-llm.com/provider/qwen-alibaba)</sub> | Qwen3.8 Flash, Qwen3.8 Max, Qwen4 Max, Qwen4 35B A3B |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 免綁卡</sub> | 🎁 Trial credit at sign-up ($30 mentioned by Baseten in November 2026) | GLM 5.3 Flash, GPT OSS 120B, GLM 5.3, DeepSeek V4.1 Flash 1214 |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 免綁卡</sub> | 🎁 10M free tokens per new API key, non-commercial use<br>⌛ One-time, per key | Jina Embeddings v5 Text Small, Jina Embeddings v5 Text Nano, Jina Embeddings v5 Omni Small, Jina Embeddings v3 |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 免綁卡</sub> | — | GLM 5.3 Flash (Uncensored), Gemma 4 26B (Uncensored), GLM 5.3 (Uncensored), DeepSeek V4.1 Flash 1214 (Uncensored) |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 免綁卡</sub> | 🎁 $0.20 at sign-up<br>⌛ 30 天 | DeepSeek V4.1 Flash (Uncensored), DeepSeek V4.1 Flash (Uncensored Fast), GLM-5.3 (Uncensored), Kimi K3.1 Pro (Uncensored) |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 免綁卡</sub> | 🎁 5 euros at sign-up<br>⌛ 90 天 | GPT-OSS 120B, Gemma 4 31B IT, GLM-5.3, MiniMax M3.1 Flash |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 免綁卡</sub> | 🎁 50 requests and $0.50 of usage a day<br>⌛ 10 days | GPT-OSS 120B, Gemma 4 31B IT, DeepSeek V4 Flash, Qwen3.6 27B |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 免綁卡</sub> | 🎁 $2 at sign-up<br>⌛ 364 days | LFM3 1.7B, LFM3 VL 2B, LFM3 Omni 2B, LFM2.5 24B A2B |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 免綁卡</sub> | 🎁 註冊贈送 100 免費額度（約 $1，按 $0.01/額度）<br>⌛ 一次性，之後按量付費 | Gemma 4 26B A4B IT, Qwen3.8 27B, Qwen3.5 0.8B, DiffusionGemma 26B A4B |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 免綁卡</sub> | — | DeepSeek V4.1 Flash 1214 (Abliterated) |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 免綁卡</sub> | 🎁 10M tokens per account, once | Arka 1.3 Max |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 免綁卡</sub> | — | Huihui Qwen3.8 27B Abliterated |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ 信箱註冊</sub> | 🎁 5 points at sign-up<br>⌛ 30 天 | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ 信箱註冊</sub> | 🎁 amount not published<br>⌛ Unused credits do not expire | GLM-5.3 Flash, Gemma 4 26B A4B, Gemma 4 31B, Qwen4 35B A3B |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ 信箱註冊</sub> | — | GLM 5.3 Flash, GLM 5.3, DeepSeek V4.1 Flash 1214, Kimi K3 |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ 信箱註冊</sub> | 🎁 200M free tokens per current model (voyage-4, code-4, rerank-3); 50M on finance and law<br>⌛ 每個帳號每個模型一次性 | Voyage 4 Large, Voyage 4, Voyage 4 Lite, Voyage Multimodal 3.5 |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ 信箱註冊</sub> | 🎁 $1 at sign-up | GLM 5.3 Flash, DeepSeek V4.1 Flash, Kimi K3.1 Pro, DeepSeek V4.1 Flash Uncensored |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ 信箱註冊</sub> | 🎁 Starting credit, amount not published | GLM 5.3 Flash, GPT OSS 120B, DeepSeek V4.1 Flash, Qwen 3.8 27B |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ 信箱註冊</sub> | 🎁 $2 at sign-up | Qwen SEA-LION v5 27B, Gemma SEA-LION v4 27B IT, Apertus v1.5 70B, ALIA 40B Instruct |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ 信箱註冊</sub> | 🎁 100M tokens, once per account | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ 信箱註冊</sub> | 🎁 30 free API calls, once per account | GPT-4o (via Coze), Gemini 1.5 Pro (via Coze) |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ 信箱註冊</sub> | 🎁 免費層配額存取，無需帳單帳戶<br>⌛ 新 Google Cloud 使用者最長 90 天 | Gemini 3.1 Pro Preview, Gemini 3 Flash Preview |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ 信箱註冊</sub> | 🎁 $2 free voucher on signup<br>⌛ 一次性 | Kimi K2.7 Code |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ 信箱註冊</sub> | 🎁 部分模型有限免費次數<br>⌛ 一次性 | See provider |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 手機驗證</sub> | 🎁 30 天試用，每天 1M tokens，無需信用卡<br>⌛ 30 天 | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 31B, GLM-5.3 |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 手機驗證</sub> | 🎁 500K tokens per model, once | Doubao Seed 2.1 Pro, Doubao Seed 2.1 Turbo, Doubao Seed Evolving |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 手機驗證</sub> | 🎁 1,000 credits, once | Qwen3.6 Plus, LingDT 3.0 Flash |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 手機驗證</sub> | 🎁 註冊贈送 INR 100 免費額度<br>⌛ One-time; credits never expire | Sarvam 105B, Sarvam 105B Conversations |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 需綁卡</sub> | 🎁 每個語言模型 1M 免費 tokens，每帳戶每模型一次<br>⌛ 90 days after claim (promo page; the docs say 1 year); campaign announced until December 31, 2…<br><sub>[詳情 →](https://free-llm.com/provider/tencent-tokenhub)</sub> | See provider |
<!--TABLE:TRIAL:END-->

### 🖥️ 本機 / 自架（無限、私密、永久免費）

| 工具 | 類型 | 亮點 |
|:---|:---|:---|
| [Ollama](https://ollama.com/) | CLI + API | 100+ 模型，支援 GPU 加速，OpenAI 相容介面 |
| [LM Studio](https://lmstudio.ai/) | 桌面 GUI | 支援任意 GGUF 模型，內建模型瀏覽器，可離線使用 |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | C/C++ 引擎 | 執行任意 GGUF 模型，相依性極少 |
| [GPT4All](https://gpt4all.io/) | 桌面應用程式 | 純 CPU 執行，不需 GPU，開源（自 2025 年 2 月起未再發布新版） |
| [Jan.ai](https://jan.ai/) | 桌面應用程式 | 注重隱私，100% 離線的 ChatGPT 替代品 |
| [Off Grid AI Desktop](https://github.com/off-grid-ai/OGAD) | 桌面應用程式 | 以本機 GGUF 模型聊天、生成圖像與搜尋檔案，提供相容 OpenAI 的本機 API，核心採用 AGPL-3.0 |
| [KoboldCpp](https://github.com/LostRuins/koboldcpp) | 單一執行檔 | 針對創意寫作最佳化，支援 GGUF |
| [llamafile](https://github.com/mozilla-ai/llamafile) | 單一執行檔 | 跨平台，結合 llama.cpp 與 Cosmopolitan Libc |
| [Text Generation WebUI](https://github.com/oobabooga/textgen) | Gradio 介面 | 高度可自訂，適合進階本機實驗 |
| [Rapid-MLX](https://github.com/raullenchai/Rapid-MLX) | 命令列 + API | 僅限 Apple Silicon Mac（MLX），提供相容 OpenAI 與 Anthropic 的端點，Apache-2.0；預設會傳送匿名使用統計，以 `--no-telemetry` 啟動即可關閉 |
| [BentoML](https://github.com/bentoml/BentoML) | 推論平台 | 可在任意環境部署任意 AI/ML 模型，正式環境等級 |

---

## 速查表：Base URL 與 API Key

目前所有免費的託管提供商，附可直接填入 OpenAI 相容用戶端的 Base URL 與建立金鑰的連結。註冊最簡單的排在前面。

<!--TABLE:QUICKREF:START-->
| 提供商 · 註冊要求 · API Key | OpenAI 相容 Base URL |
|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://aistudio.google.com/)</sub> | `https://generativelanguage.googleapis.com/v1beta/openai` |
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://openrouter.ai/)</sub> | `https://openrouter.ai/api/v1` |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://console.groq.com/)</sub> | `https://api.groq.com/openai/v1` |
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 需綁卡 · [🔑&nbsp;金鑰](https://cerebras.ai/inference)</sub> | `https://api.cerebras.ai/v1` |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://build.nvidia.com/explore/discover)</sub> | `https://integrate.api.nvidia.com/v1` |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://dash.cloudflare.com/)</sub> | `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1` |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://cohere.com/)</sub> | `https://api.cohere.ai/compatibility/v1` |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://z.ai/)</sub> | `https://api.z.ai/api/paas/v4` |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://kilo.ai/gateway)</sub> | `https://ai-gateway.kilo.ai/api/v1` |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 需綁卡 · [🔑&nbsp;金鑰](https://console.scaleway.com/generative-api/models)</sub> | `https://api.scaleway.ai/v1` |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://endpoints.ai.cloud.ovh.net/)</sub> | `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1` |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://vercel.com/ai-gateway)</sub> | `https://ai-gateway.vercel.sh/v1` |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://fireworks.ai/)</sub> | `https://api.fireworks.ai/inference/v1` |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://bailian.console.alibabacloud.com/)</sub> | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://modelscope.cn)</sub> | `https://api-inference.modelscope.cn/v1` |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://requesty.ai/)</sub> | `https://router.requesty.ai/v1` |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://freeinference.org)</sub> | `https://freeinference.org/v1` |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://www.siliconflow.cn/pricing)</sub> | `https://api.siliconflow.cn/v1` |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://docs.bigmodel.cn/cn/guide/start/model-overview)</sub> | `https://open.bigmodel.cn/api/paas/v4` |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://aiapi.network/)</sub> | `https://aiapi.network/v1` |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://www.baseten.co/)</sub> | `https://inference.baseten.co/v1` |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://pages.edgeone.ai/use-cases/free-llm-api)</sub> | `https://ai-gateway.edgeone.link/v1` |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://jina.ai/embeddings/)</sub> | `https://api.jina.ai/v1` |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://uncensoredai.click/)</sub> | `https://api.uncensoredai.click/v1` |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://bf16.ai/)</sub> | `https://api.bf16.ai/v1` |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://infercom.ai)</sub> | `https://api.infercom.ai/v1` |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://pollinations.ai)</sub> | `https://gen.pollinations.ai/v1` |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://vaaya.ai/free-llm-api)</sub> | `https://vaaya.ai/api/llm/v1` |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://inferbase.ai)</sub> | `https://api.inferbase.ai/v1` |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://www.liquid.ai/api)</sub> | `https://api.liquid.ai/openai/v1` |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://docs.vlm.run/gateway/rate-limits)</sub> | `https://gateway.vlm.run/v1/openai` |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://aihorde.net)</sub> | `https://oai.aihorde.net/v1` |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://clod.io)</sub> | `https://api.clod.io/v1` |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://flopmesh.com/broker)</sub> | `https://api.flopmesh.com/v1` |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://inola.ai/)</sub> | `https://api.inola.ai/v1` |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://nexroute.run/)</sub> | `https://nexroute.run/v1` |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://www.orcarouter.ai/)</sub> | `https://api.orcarouter.ai/v1` |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://plugsky.com/)</sub> | `https://api.plugsky.com/v1` |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://antirefusal.com/en/)</sub> | `https://api.antirefusal.com/v1` |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://arka.builditomi.com/)</sub> | `https://api.builditomi.com/v1` |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://dl.new/)</sub> | `https://api.dl.new/v1` |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://api.tensornet.app/)</sub> | `https://api.tensornet.app/v1` |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 免綁卡 · [🔑&nbsp;金鑰](https://platform.trueopen.ai/)</sub> | `https://llm.trueopen.ai/v1` |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://aihubmix.com)</sub> | `https://aihubmix.com/v1` |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://getheli.ru/)</sub> | `https://getheli.ru/v1` |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://docs.meganova.ai/tiers)</sub> | `https://api.meganova.ai/v1` |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://notebooks.amd.com/tokenlab)</sub> | `https://api.tokenlab.amd.com/v1` |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://uncensoredlabs.dev/)</sub> | `https://uncensoredlabs.dev/v1` |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://docs.adaptionlabs.ai/inference-stacks/models/)</sub> | `https://api.prod.adaptionlabs.ai/api/v1` |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://opencsg.com/)</sub> | `https://opencsg.com/aigateway/v1` |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://docs.voyageai.com/docs/pricing)</sub> | `https://api.voyageai.com/v1` |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://hackrouter.ai/)</sub> | `https://api.hackrouter.ai/v1` |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://llmtr.com/en/terms)</sub> | `https://llmtr.com/v1` |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://inpherio.co.uk/)</sub> | `https://inpherio.co.uk/v1` |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://poixe.com/)</sub> | `https://api.poixe.com/v1` |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://routeway.ai/)</sub> | `https://api.routeway.ai/v1` |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://aethercomputee.com/)</sub> | `https://api.aethercomputee.com/v1` |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://architect.co/inference/)</sub> | `https://router.inference.ai.exchange/v1` |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://bazaarlink.ai/free)</sub> | `https://api.bazaarlink.ai/v1` |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://llm.kiwi/pricing)</sub> | `https://api.llm.kiwi/v1` |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://platform.publicai.co/docs)</sub> | `https://api.publicai.co/v1` |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://docs.sea-lion.ai/guides/inferencing/api)</sub> | `https://api.sea-lion.ai/v1` |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://agnes-ai.com)</sub> | `https://apihub.agnes-ai.com/v1` |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://inference.dahl.global/)</sub> | `https://inference.dahl.global/v1` |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://kiosapi.id/pricing)</sub> | `https://api.kiosapi.id/v1` |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://opentyphoon.ai)</sub> | `https://api.opentyphoon.ai/v1` |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://tokenharbor.ai)</sub> | `https://tokenharbor.ai/v1` |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://www.coze.com/)</sub> | `https://api.coze.com/v1` |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview)</sub> | <sub>僅原生 API — [接入說明](https://free-llm.com/provider/vertex-ai-express)</sub> |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://simplellm.eu/docs/)</sub> | `https://api.simplellm.eu/v1` |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://tokenrouter.com/models)</sub> | `https://api.tokenrouter.com/v1` |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://www.hpc-ai.com/model-apis)</sub> | `https://api.hpc-ai.com/inference/v1` |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://kado.so/)</sub> | `https://api.kado.so/v1` |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://raon.krafton.ai/en/)</sub> | `https://raon-api.krafton.ai/v1` |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://docs.exaone.ai/en)</sub> | `https://api.exaone.ai/v1` |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://docs.mixlayer.com/credits-and-limits)</sub> | `https://models.mixlayer.ai/v1` |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://zro.moonmath.ai)</sub> | `https://zro.moonmath.ai/v1` |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://docs.bytez.com/model-api/docs/billing)</sub> | `https://api.bytez.com/models/v2/openai/v1` |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ 信箱註冊 · [🔑&nbsp;金鑰](https://replicate.com/)</sub> | <sub>僅原生 API — [接入說明](https://free-llm.com/provider/replicate)</sub> |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://regolo.ai)</sub> | `https://api.regolo.ai/v1` |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://developer.amd.com.cn/radeon/tokenfactory)</sub> | `https://developer.amd.com.cn/radeon/api/v1` |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://www.sensenova.cn/token-plan)</sub> | `https://token.sensenova.cn/v1` |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://gonkabroker.com)</sub> | `https://proxy.gonkabroker.com/v1` |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://www.volcengine.com/product/ark)</sub> | `https://ark.cn-beijing.volces.com/api/v3` |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://maas.antdigital.com/)</sub> | `https://maas-api.antdigital.com/v1` |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://moark.com/docs/FAQ)</sub> | `https://api.moark.com/v1` |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://www.sarvam.ai/api-pricing)</sub> | `https://api.sarvam.ai/v1` |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://www.xfyun.cn/doc/spark/HTTP调用文档.html)</sub> | `https://spark-api-open.xf-yun.com/v1` |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 手機驗證 · [🔑&nbsp;金鑰](https://munito.ai)</sub> | `https://api.munito.ai/inference/v1` |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 需綁卡 · [🔑&nbsp;金鑰](https://axforge.ai/)</sub> | `https://api.axforge.ai/v1` |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 需綁卡 · [🔑&nbsp;金鑰](https://docs.sailresearch.com/pricing)</sub> | `https://api.sailresearch.com/v1` |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 需綁卡 · [🔑&nbsp;金鑰](https://www.ibm.com/products/watsonx-ai/pricing)</sub> | <sub>僅原生 API — [接入說明](https://free-llm.com/provider/ibm-watsonx)</sub> |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 需綁卡 · [🔑&nbsp;金鑰](https://www.aionlabs.ai/pricing/)</sub> | `https://api.aionlabs.ai/v1` |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 需綁卡 · [🔑&nbsp;金鑰](https://portal.nousresearch.com)</sub> | `https://inference-api.nousresearch.com/v1` |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 需綁卡 · [🔑&nbsp;金鑰](https://platform.reflection.ai/)</sub> | `https://api.reflection.ai/openai/v1` |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 需綁卡 · [🔑&nbsp;金鑰](https://www.tencentcloud.com/act/pro/tokenhub)</sub> | `https://tokenhub-intl.tencentcloudmaas.com/v1` |
<!--TABLE:QUICKREF:END-->

---

## 我們如何確保正確

- **只認官方來源。** 每一項上線前，都會在提供商自己的價格頁、文件或公開的 `/v1/models` 清單上核實免費額度。第三方清單與部落格文章不算數。
- **每晚重建。** 本 README 中的表格、[免費額度變更紀錄](FREE-TIER-CHANGELOG.md)與 Router 的目錄快照每天都依據 free-llm.com 資料庫重新產生。手動修改表格會被覆蓋，更正要改資料本身。
- **不會悄悄消失。** 當某個模型或提供商不再免費時，會被標記並連同日期記錄在[更新紀錄](https://free-llm.com/changelog)（[RSS](https://free-llm.com/changelog-feed)）中，而不是直接刪除。
- **讀者讓它保持誠實。** 許多變更來自注意到免費額度結束的使用者。如果你發現了，請附上官方頁面連結[提交更正](https://github.com/nejib1/Free-LLM/issues/new/choose)，或使用提供商頁面上的回報按鈕。
- **不收錄金鑰池。** 轉售或共用其他公司模型存取權的服務（「免費 Claude/GPT 金鑰」）一律不收錄。
- **只用官方端點和你自己的免費 Key。** 不收錄逆向的網頁版介面，不偽裝其他工具來使用其免費額度，也沒有「Star 才能解鎖」。每個模型都寫明要送出的準確 API ID。

---

## 常見問題

<details>
<summary><strong>這些 API 真的免費嗎？</strong></summary>

是的，但有限制。這裡的「免費」指不付費也能真正呼叫 API：有速率限制的免費方案、可續期額度，或註冊贈送的一次性額度。沒有一個是無限的，每個提供商的限制都已列出。只有 Ollama 等本機工具才是真正無限的，因為它們在你自己的硬體上執行。
</details>

<details>
<summary><strong>需要信用卡嗎？</strong></summary>

大多數提供商都不需要。每一項都標示了 🟢 免綁卡、✉️ 信箱註冊、📱 手機驗證或 💳 需綁卡。有時即使不扣款，也需要綁卡才能開通免費額度，這類提供商都有明確標示。
</details>

<details>
<summary><strong>應該從哪個開始？</strong></summary>

對大多數人來說：[Google AI Studio](https://free-llm.com/provider/google-ai-studio)（Gemini、長上下文、圖像）、[Groq](https://free-llm.com/provider/groq-cloud)（速度）和 [OpenRouter](https://free-llm.com/provider/openrouter)（一把金鑰用眾多免費模型）。三者都免綁卡。其他需求請看[從這裡開始](#-從這裡開始目前最佳免費選擇)。
</details>

<details>
<summary><strong>免費額度可以用於正式環境或商業用途嗎？</strong></summary>

取決於提供商。有些免費方案明確僅限評估或非商業用途（例如 Cohere 的試用金鑰），部分閘道上的免費模型可能會用你的提示詞做訓練。在此基礎上開發前請閱讀提供商條款，並準備好備援方案：免費額度可能隨時變更。
</details>

<details>
<summary><strong>我的提示詞是私密的嗎？</strong></summary>

不一定。部分免費模型（尤其是聚合平台上的）可能會記錄輸入或用於訓練。請查看提供商的資料政策，不要向免費端點傳送機密或個人資料；重視隱私時請使用本機模型。
</details>

<details>
<summary><strong>達到上限會怎樣？</strong></summary>

API 會回傳 HTTP `429 Too Many Requests`，直到時間視窗重置（依提供商按分鐘、按天或按月）。使用退避重試、切換到提供同一模型的其他提供商，或使用 [Free-LLM Router](#-free-llm-router把許多小額免費方案合成一個大的)，都能讓服務持續運作。
</details>

<details>
<summary><strong>有機器可讀的版本嗎？</strong></summary>

有：[free-llm.com/catalog.json](https://free-llm.com/catalog.json) 列出了所有免費提供商與模型，包含 Base URL 與限制。Router 使用的就是它，你也可以用。
</details>

---

## 指南

[free-llm.com/guides](https://free-llm.com/guides/) 上的深度指南（英文），使用同一份資料保持更新：

| 入門 | 程式設計 | 進階 |
|:---|:---|:---|
| [2027 年最佳免費 LLM API](https://free-llm.com/guides/best-free-llm-apis-2027) | [免費使用 Claude Code](https://free-llm.com/guides/claude-code-free) | [永不觸發限流：備援鏈](https://free-llm.com/guides/free-llm-fallback-system) |
| [免費 LLM API 終極指南](https://free-llm.com/guides/ultimate-free-llm-api-guide) | [最適合程式設計的免費 LLM](https://free-llm.com/guides/best-free-llm-for-coding) | [免費 LLM API 限流比較](https://free-llm.com/guides/free-llm-api-rate-limits) |
| [免費 Gemini API 金鑰：限額與設定](https://free-llm.com/guides/free-gemini-api-key-setup) | [透過 API 免費使用 DeepSeek](https://free-llm.com/guides/free-deepseek-api) | [免費視覺 LLM API](https://free-llm.com/guides/free-vision-llm-apis) |
| [Gemini 與 ChatGPT 免費方案比較](https://free-llm.com/guides/gemini-vs-chatgpt-free) | [如何使用 OpenRouter](https://free-llm.com/guides/how-to-use-openrouter) | [OpenRouter 替代方案](https://free-llm.com/guides/openrouter-alternatives) |
| [2026 年最佳免費 LLM API](https://free-llm.com/guides/best-free-llm-apis-2026) | [免費 Embedding API](https://free-llm.com/guides/free-embeddings-api) | [用 Ollama 執行本機 LLM](https://free-llm.com/guides/local-llm-ollama-guide) |

📰 月報：[2026 年 12 月的變化](https://free-llm.com/guides/free-llm-apis-december-2026-what-changed) · [2026 年 11 月](https://free-llm.com/guides/free-llm-apis-november-2026-what-changed) · [2026 年度回顧](https://free-llm.com/guides/free-llm-apis-2026-year-in-review)

---

## 程式碼範例

[`code-examples/`](code-examples/) 為每個提供商準備了一個資料夾，內含 `python.py`、`javascript.js`、`curl.sh` 與列出免費模型的 README；填入金鑰即可執行。

**依程式設計助手：** [Claude Code](code-examples/claude-code.md) · [Cursor](code-examples/cursor.md) · [Codex CLI](code-examples/codex.md) · [OpenCode](code-examples/opencode.md)

**依框架：** [LangChain](code-examples/frameworks/langchain-python.md) · [LangChain.js](code-examples/frameworks/langchain-js.md) · [LlamaIndex](code-examples/frameworks/llamaindex.md) · [CrewAI](code-examples/frameworks/crewai.md) · [Pydantic AI](code-examples/frameworks/pydantic-ai.md) · [OpenAI Agents SDK](code-examples/frameworks/openai-agents-sdk.md) · [Vercel AI SDK](code-examples/frameworks/vercel-ai-sdk.md) · [LiteLLM](code-examples/frameworks/litellm.md) · [Agno](code-examples/frameworks/agno.md) · [smolagents](code-examples/frameworks/smolagents.md) · [DSPy](code-examples/frameworks/dspy.md) · [Google ADK](code-examples/frameworks/google-adk.md) · [n8n](code-examples/frameworks/n8n.md) · [Dify](code-examples/frameworks/dify.md) · [Open WebUI](code-examples/frameworks/open-webui.md)（英文）

<!--CODEEX:PROVIDERS:START-->
**依提供商分類（94 個）：** [Adaption](code-examples/adaption-labs) · [AetherComputee](code-examples/aethercomputee) · [Agnes AI](code-examples/agnes-ai) · [AI Horde (OpenAI-compatible front)](code-examples/ai-horde) · [AIHubMix (free models)](code-examples/aihubmix) · [Aion Labs](code-examples/aion-labs) · [AMD Radeon Cloud (Token Factory)](code-examples/amd-radeon-cloud-china) · [AMD Token Lab](code-examples/amd-token-lab) · [Ant Digital DTMaaS](code-examples/ant-digital-dtmaas) · [Anti-Refusal](code-examples/anti-refusal) · [Architect Inference](code-examples/architect-inference) · [Arka (BuildItOmi)](code-examples/arka-builditomi) · [AxForge](code-examples/axforge) · [Baichuan AI](code-examples/baichuan) · [Baseten](code-examples/baseten) · [BazaarLink](code-examples/bazaarlink) · [BF16](code-examples/bf16) · [Bytez](code-examples/bytez) · [Cerebras](code-examples/cerebras) · [CLoD](code-examples/clod) · [Cloudflare Workers AI](code-examples/cloudflare-workers-ai) · [Cohere](code-examples/cohere) · [Coze](code-examples/coze) · [Dahl Inference](code-examples/dahl-inference) · [dl.new](code-examples/dl-new) · [EdgeOne Makers Models](code-examples/edgeone-makers) · [Fireworks AI](code-examples/fireworks-ai) · [FLOPMesh](code-examples/flopmesh) · [FreeInference](code-examples/freeinference) · [Gonka Broker](code-examples/gonka-broker) · [Google AI Studio](code-examples/google-ai-studio) · [Google Vertex AI express mode (Gemini Enterprise Agent Platform)](code-examples/vertex-ai-express) · [Groq](code-examples/groq-cloud) · [Hackrouter](code-examples/hackrouter) · [Heli](code-examples/heli) · [HPC-AI Model APIs](code-examples/hpc-ai) · [IBM watsonx.ai (Lite plan)](code-examples/ibm-watsonx) · [iFlytek Spark Lite](code-examples/iflytek-spark) · [Inferbase](code-examples/inferbase) · [Infercom](code-examples/infercom) · [Inola](code-examples/inola) · [Inpherio](code-examples/inpherio) · [Jina AI (Embeddings / Reader API)](code-examples/jina-ai) · [Kado](code-examples/kado) · [Kilo AI Gateway](code-examples/kilo-gateway) · [Kiosapi.id](code-examples/kiosapi) · [KRAFTON Raon](code-examples/krafton-raon) · [LG EXAONE](code-examples/lg-exaone) · [Liquid AI](code-examples/liquid-ai) · [LLM.kiwi](code-examples/llm-kiwi) · [LLMTR](code-examples/llmtr) · [MegaNova AI](code-examples/meganova) · [Mixlayer](code-examples/mixlayer) · [Moark (Gitee AI)](code-examples/moark) · [ModelScope](code-examples/modelscope) · [Munito AI](code-examples/munito-ai) · [NexRoute](code-examples/nexroute) · [Nous Portal](code-examples/nous-portal) · [NVIDIA NIM](code-examples/nvidia-nim) · [OpenRouter](code-examples/openrouter) · [OpenTyphoon (Typhoon API)](code-examples/opentyphoon) · [OrcaRouter](code-examples/orcarouter) · [OVH AI Endpoints](code-examples/ovh-ai) · [Plugsky](code-examples/plugsky) · [Poixe AI](code-examples/poixe-aipoixe-ai) · [Pollinations.ai](code-examples/pollinations-ai) · [Public AI](code-examples/public-ai) · [Qwen (Alibaba)](code-examples/qwen-alibaba) · [Reflection AI](code-examples/reflection-ai) · [Regolo.ai](code-examples/regolo-ai) · [Replicate](code-examples/replicate) · [Requesty](code-examples/requesty) · [Routeway](code-examples/routeway) · [Sail Research](code-examples/sail-research) · [Sarvam AI](code-examples/sarvam-ai) · [Scaleway Generative APIs](code-examples/scaleway) · [SEA-LION API](code-examples/sea-lion) · [SenseNova (SenseTime)](code-examples/sensenova) · [SiliconFlow](code-examples/siliconflow) · [SimpleLLM](code-examples/simplellm) · [Tencent Cloud TokenHub](code-examples/tencent-tokenhub) · [TensorNet App](code-examples/tensornet-app) · [Token Harbor](code-examples/token-harbor) · [TokenRouter](code-examples/tokenrouter) · [TrueOpen](code-examples/trueopen) · [UncensoredLabs](code-examples/uncensoredlabs) · [Vaaya](code-examples/vaaya) · [Vercel AI Gateway](code-examples/vercel-ai-gateway) · [VLM Run Gateway](code-examples/vlm-run) · [Volcengine Ark (ByteDance Doubao)](code-examples/volcengine-ark) · [Voyage AI (embeddings & rerankers)](code-examples/voyage-ai) · [Z.AI (GLM)](code-examples/z-ai) · [Zhipu BigModel (China)](code-examples/zhipu-bigmodel) · [Zro (MoonMath)](code-examples/zro)
<!--CODEEX:PROVIDERS:END-->

**本機 / 自架：** [BentoML](code-examples/bentoml) · [GPT4All](code-examples/gpt4all) · [Jan.ai](code-examples/jan-ai) · [KoboldCpp](code-examples/koboldcpp) · [llama.cpp](code-examples/llama-cpp) · [llamafile](code-examples/llamafile) · [LM Studio](code-examples/lm-studio) · [Ollama](code-examples/ollama) · [Text Gen WebUI](code-examples/text-generation-webui)

<details>
<summary><strong>儲存庫結構</strong></summary>

```
Free-LLM/
├── README.md                  ← English
├── README.zh-CN.md            ← 简体中文
├── README.zh-TW.md            ← 繁體中文（目前）
├── README.ja.md               ← 日本語
├── README.ko.md               ← 한국어
├── FREE-TIER-CHANGELOG.md     ← 依日期記錄每次免費額度的開始與結束
├── code-examples/             ← 可直接執行的程式碼，依提供商與程式設計工具分類
├── data/providers.json        ← 完整資料集 JSON（MIT），每晚重建
├── skills/free-llm-apis/      ← 給 Claude 等代理的 Agent Skill
├── apps/                      ← 10 個免費 AI 應用，每個一個短檔案
├── STATUS.md                  ← 每個服務商的每日實測結果
├── router/                    ← Free-LLM Router（原始碼、測試、文件）
├── package.json · Dockerfile  ← 安裝或執行 Router
├── CHANGELOG.md               ← Router 版本說明
├── CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md · SUPPORT.md
└── LICENSE                    ← MIT
```
</details>

---

## 🤖 給 AI 代理和應用：Agent Skill 與 JSON 資料源

**Agent Skill。** [`skills/free-llm-apis/SKILL.md`](skills/free-llm-apis/SKILL.md) 讓 Claude Code、Claude Desktop 等支援 Skill 的代理學會挑選免費供應商：Base URL、限額、註冊要求與模型 ID。每晚由與本頁相同的資料重新產生。

```bash
mkdir -p ~/.claude/skills/free-llm-apis
curl -fsSL https://raw.githubusercontent.com/nejib1/Free-LLM/main/skills/free-llm-apis/SKILL.md -o ~/.claude/skills/free-llm-apis/SKILL.md
```

**JSON 資料源。** 全部供應商與免費模型（`base_url`、限額、註冊要求、模型 ID），MIT 授權：

| 來源 | 網址 |
|:---|:---|
| 即時 | `https://free-llm.com/catalog.json` |
| CDN（每日更新） | `https://cdn.jsdelivr.net/gh/nejib1/Free-LLM@main/data/providers.json` |
| 中國大陸鏡像 | `https://cdn.jsdmirror.com/gh/nejib1/Free-LLM@main/data/providers.json` |

---

## 參與貢獻

最有價值的貢獻是更正：免費額度的變化速度，任何人都無法獨自跟上。

1. **發現錯誤或過時資訊？** 附上提供商官方頁面連結，[提交資料更正](https://github.com/nejib1/Free-LLM/issues/new/choose)。直接在 PR 中修改表格也可以：表格每晚重建，我們會把內容更新到資料庫，並把你列為共同作者。
2. **缺少某個提供商？** 使用[提交表單](https://free-llm.com/submit)或「Add a provider」issue 表單。歡迎服務商提交自己的服務，只需說明身分。
3. **有我們尚未涵蓋的工具設定？** 歡迎向 [`code-examples/`](code-examples/) 與 Router 提交 PR，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。

**收錄標準：** 真實的免費 API 存取（免費方案、可續期額度或明確標示的試用額度），公開可用（無候補名單或封閉測試），由提供商自己營運（不收錄轉售或共用的金鑰），並經官方頁面核實。

---

## 🙌 貢獻者

<!--CONTRIBUTORS:START-->
我們採用的每一份貢獻都會署名：你的名字會出現在這裡與 [CONTRIBUTORS.md](CONTRIBUTORS.md) 中，在提交中列為共同作者（因此會出現在 GitHub 的 Contributors 清單），並在 issue 中收到感謝。資料更正和程式碼同樣重要。

<table>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/octo-patch"><img src="https://avatars.githubusercontent.com/u/266937838?v=4&s=80" width="64" height="64" alt="octo-patch"><br><sub><b>octo-patch</b></sub></a><br><sub title="MiniMax-M3.1-Flash in auto:reasoning routes, with a regression test, MiniMax M4 recognized as an always-thinking model">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/40">#40</a> <a href="https://github.com/nejib1/Free-LLM/issues/68">#68</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/tridev-tej"><img src="https://avatars.githubusercontent.com/u/188414140?v=4&s=80" width="64" height="64" alt="tridev-tej"><br><sub><b>tridev-tej</b></sub></a><br><sub title="--json output for status, models and providers, with a CLI test">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/43">#43</a> <a href="https://github.com/nejib1/Free-LLM/issues/45">#45</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/astocero-stack"><img src="https://avatars.githubusercontent.com/u/300149493?v=4&s=80" width="64" height="64" alt="astocero-stack"><br><sub><b>astocero-stack</b></sub></a><br><sub title="OpenCode setup guide">📖 文件</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alfa-reza"><img src="https://avatars.githubusercontent.com/u/239479281?v=4&s=80" width="64" height="64" alt="alfa-reza"><br><sub><b>alfa-reza</b></sub></a><br><sub title="Vercel AI Gateway, Kilo AI Gateway, Routeway, Api.Airforce, LLM7.io models">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/9">#9</a> <a href="https://github.com/nejib1/Free-LLM/issues/10">#10</a> <a href="https://github.com/nejib1/Free-LLM/issues/11">#11</a> <a href="https://github.com/nejib1/Free-LLM/issues/12">#12</a> <a href="https://github.com/nejib1/Free-LLM/issues/15">#15</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alexstalkingking-ai"><img src="https://avatars.githubusercontent.com/u/294624862?v=4&s=80" width="64" height="64" alt="alexstalkingking-ai"><br><sub><b>alexstalkingking-ai</b></sub></a><br><sub title="First OpenCode guide proposal">📖 文件 <a href="https://github.com/nejib1/Free-LLM/issues/7">#7</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DecayingSec"><img src="https://avatars.githubusercontent.com/u/56653747?v=4&s=80" width="64" height="64" alt="DecayingSec"><br><sub><b>DecayingSec</b></sub></a><br><sub title="Nous Portal asks for a payment method">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/APT37"><img src="https://avatars.githubusercontent.com/u/175374158?v=4&s=80" width="64" height="64" alt="APT37"><br><sub><b>APT37</b></sub></a><br><sub title="Screenshots that settled the Nous Portal card question">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/yummy342"><img src="https://avatars.githubusercontent.com/u/287117562?v=4&s=80" width="64" height="64" alt="yummy342"><br><sub><b>yummy342</b></sub></a><br><sub title="FreeModel">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/20">#20</a> <a href="https://github.com/nejib1/Free-LLM/issues/21">#21</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/autoimago"><img src="https://avatars.githubusercontent.com/u/231848405?v=4&s=80" width="64" height="64" alt="autoimago"><br><sub><b>autoimago</b></sub></a><br><sub title="Dahl Inference details">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/23">#23</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/K-3-LT"><img src="https://avatars.githubusercontent.com/u/76082878?v=4&s=80" width="64" height="64" alt="K-3-LT"><br><sub><b>K-3-LT</b></sub></a><br><sub title="IteraCompute promotion terms and end date">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/26">#26</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vvvvking"><img src="https://avatars.githubusercontent.com/u/270492221?v=4&s=80" width="64" height="64" alt="vvvvking"><br><sub><b>vvvvking</b></sub></a><br><sub title="NovAI permanent free tier and models">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/28">#28</a> <a href="https://github.com/nejib1/Free-LLM/issues/32">#32</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/abdeshahi"><img src="https://avatars.githubusercontent.com/u/300836033?v=4&s=80" width="64" height="64" alt="abdeshahi"><br><sub><b>abdeshahi</b></sub></a><br><sub title="Claude Code guide: Anthropic format, ANTHROPIC_MODEL, proxy setup">📖 文件 <a href="https://github.com/nejib1/Free-LLM/issues/29">#29</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/noraj"><img src="https://avatars.githubusercontent.com/u/16578570?v=4&s=80" width="64" height="64" alt="noraj"><br><sub><b>noraj</b></sub></a><br><sub title="Hetzner Inference sign-up requirements">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/30">#30</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/waylake"><img src="https://avatars.githubusercontent.com/u/101973534?v=4&s=80" width="64" height="64" alt="waylake"><br><sub><b>waylake</b></sub></a><br><sub title="Inferaft">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/33">#33</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/Volko61"><img src="https://avatars.githubusercontent.com/u/147256076?v=4&s=80" width="64" height="64" alt="Volko61"><br><sub><b>Volko61</b></sub></a><br><sub title="cheapllm.shop details">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/34">#34</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/itzosama"><img src="https://avatars.githubusercontent.com/u/55598032?v=4&s=80" width="64" height="64" alt="itzosama"><br><sub><b>itzosama</b></sub></a><br><sub title="Ollama Cloud Beam no longer free">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/35">#35</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/CarpeNecopinum"><img src="https://avatars.githubusercontent.com/u/2080713?v=4&s=80" width="64" height="64" alt="CarpeNecopinum"><br><sub><b>CarpeNecopinum</b></sub></a><br><sub title="Mistral API no longer free">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/37">#37</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JoursBleu"><img src="https://avatars.githubusercontent.com/u/22388449?v=4&s=80" width="64" height="64" alt="JoursBleu"><br><sub><b>JoursBleu</b></sub></a><br><sub title="AMD Radeon Cloud Token Factory">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/38">#38</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DoSpamu"><img src="https://avatars.githubusercontent.com/u/63198180?v=4&s=80" width="64" height="64" alt="DoSpamu"><br><sub><b>DoSpamu</b></sub></a><br><sub title="Added AMD Token Lab">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/47">#47</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/pvnpll"><img src="https://avatars.githubusercontent.com/u/279043762?v=4&s=80" width="64" height="64" alt="pvnpll"><br><sub><b>pvnpll</b></sub></a><br><sub title="SSH tunnel tip in doctor, status and dashboard, Corrected AxForge">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/46">#46</a> <a href="https://github.com/nejib1/Free-LLM/issues/50">#50</a> <a href="https://github.com/nejib1/Free-LLM/issues/67">#67</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/weare-linkrra"><img src="https://avatars.githubusercontent.com/u/355012752?v=4&s=80" width="64" height="64" alt="weare-linkrra"><br><sub><b>weare-linkrra</b></sub></a><br><sub title="Synap free tier check">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/49">#49</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/xenxenxen00"><img src="https://avatars.githubusercontent.com/u/279291135?v=4&s=80" width="64" height="64" alt="xenxenxen00"><br><sub><b>xenxenxen00</b></sub></a><br><sub title="Added UncensoredLabs, Corrected UncensoredLabs">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/58">#58</a> <a href="https://github.com/nejib1/Free-LLM/issues/95">#95</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/nontheking"><img src="https://avatars.githubusercontent.com/u/192228825?v=4&s=80" width="64" height="64" alt="nontheking"><br><sub><b>nontheking</b></sub></a><br><sub title="Corrected AMD Radeon Cloud (Token Factory), Corrected Regolo.ai">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/59">#59</a> <a href="https://github.com/nejib1/Free-LLM/issues/65">#65</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vaishnavsm"><img src="https://avatars.githubusercontent.com/u/22424769?v=4&s=80" width="64" height="64" alt="vaishnavsm"><br><sub><b>vaishnavsm</b></sub></a><br><sub title="Added Kado via free-llm.com">🔍 資料</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Pazaak"><img src="https://avatars.githubusercontent.com/u/12625721?v=4&s=80" width="64" height="64" alt="Pazaak"><br><sub><b>Pazaak</b></sub></a><br><sub title="router: retired Cloudflare models and long requests (#55), model ratings and name spellings (#101)">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/55">#55</a> <a href="https://github.com/nejib1/Free-LLM/issues/101">#101</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alichherawalla"><img src="https://avatars.githubusercontent.com/u/4958010?v=4&s=80" width="64" height="64" alt="alichherawalla"><br><sub><b>alichherawalla</b></sub></a><br><sub title="Off Grid AI Desktop in the local tools table">📖 文件 <a href="https://github.com/nejib1/Free-LLM/issues/51">#51</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/ruspea"><img src="https://avatars.githubusercontent.com/u/10578506?v=4&s=80" width="64" height="64" alt="ruspea"><br><sub><b>ruspea</b></sub></a><br><sub title="Added Inpherio, Corrected Inpherio">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/63">#63</a> <a href="https://github.com/nejib1/Free-LLM/issues/70">#70</a> <a href="https://github.com/nejib1/Free-LLM/issues/82">#82</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yash24575"><img src="https://avatars.githubusercontent.com/u/294737716?v=4&s=80" width="64" height="64" alt="yash24575"><br><sub><b>yash24575</b></sub></a><br><sub title="Added AetherComputee">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/ApoorvKhanna"><img src="https://avatars.githubusercontent.com/u/2233559?v=4&s=80" width="64" height="64" alt="ApoorvKhanna"><br><sub><b>ApoorvKhanna</b></sub></a><br><sub title="Added Vaaya, Corrected Vaaya">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/69">#69</a> <a href="https://github.com/nejib1/Free-LLM/issues/84">#84</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/mihail-gribov"><img src="https://avatars.githubusercontent.com/u/133921329?v=4&s=80" width="64" height="64" alt="mihail-gribov"><br><sub><b>mihail-gribov</b></sub></a><br><sub title="Added Inola, Corrected Inola">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/73">#73</a> <a href="https://github.com/nejib1/Free-LLM/issues/77">#77</a> <a href="https://github.com/nejib1/Free-LLM/issues/106">#106</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Grexlabs"><img src="https://avatars.githubusercontent.com/u/250652374?v=4&s=80" width="64" height="64" alt="Grexlabs"><br><sub><b>Grexlabs</b></sub></a><br><sub title="Added GrexLabs">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/76">#76</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Ngnhatnam4"><img src="https://avatars.githubusercontent.com/u/147258397?v=4&s=80" width="64" height="64" alt="Ngnhatnam4"><br><sub><b>Ngnhatnam4</b></sub></a><br><sub title="Updated Google AI Studio via free-llm.com">🔍 資料</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/raullenchai"><img src="https://avatars.githubusercontent.com/u/989846?v=4&s=80" width="64" height="64" alt="raullenchai"><br><sub><b>raullenchai</b></sub></a><br><sub title="Rapid-MLX in the local tools table">📖 文件 <a href="https://github.com/nejib1/Free-LLM/issues/83">#83</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/josecartro"><img src="https://avatars.githubusercontent.com/u/8457175?v=4&s=80" width="64" height="64" alt="josecartro"><br><sub><b>josecartro</b></sub></a><br><sub title="Corrected AxForge">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/66">#66</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/KhadaZane"><img src="https://avatars.githubusercontent.com/u/105927427?v=4&s=80" width="64" height="64" alt="KhadaZane"><br><sub><b>KhadaZane</b></sub></a><br><sub title="Corrected OrcaRouter">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/79">#79</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/johannoriel"><img src="https://avatars.githubusercontent.com/u/170939618?v=4&s=80" width="64" height="64" alt="johannoriel"><br><sub><b>johannoriel</b></sub></a><br><sub title="Found that install.sh was refused for curl">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/81">#81</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/laizhi066-cloud"><img src="https://avatars.githubusercontent.com/u/272087269?v=4&s=80" width="64" height="64" alt="laizhi066-cloud"><br><sub><b>laizhi066-cloud</b></sub></a><br><sub title="Added Ant Digital DTMaaS">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/86">#86</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/sinameraji"><img src="https://avatars.githubusercontent.com/u/6380359?v=4&s=80" width="64" height="64" alt="sinameraji"><br><sub><b>sinameraji</b></sub></a><br><sub title="Added dl.new">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/87">#87</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/jamg26"><img src="https://avatars.githubusercontent.com/u/44177731?v=4&s=80" width="64" height="64" alt="jamg26"><br><sub><b>jamg26</b></sub></a><br><sub title="Added OakLM, Corrected OakLM, fixed the OakLM code examples (#102)">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/89">#89</a> <a href="https://github.com/nejib1/Free-LLM/issues/99">#99</a> <a href="https://github.com/nejib1/Free-LLM/issues/102">#102</a> <a href="https://github.com/nejib1/Free-LLM/issues/107">#107</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/joachimber"><img src="https://avatars.githubusercontent.com/u/243000241?v=4&s=80" width="64" height="64" alt="joachimber"><br><sub><b>joachimber</b></sub></a><br><sub title="Added FLOPMesh">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/92">#92</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/frederik-maker"><img src="https://avatars.githubusercontent.com/u/234253016?v=4&s=80" width="64" height="64" alt="frederik-maker"><br><sub><b>frederik-maker</b></sub></a><br><sub title="Added TensorNet App">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/93">#93</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yanstd888"><img src="https://avatars.githubusercontent.com/u/259196357?v=4&s=80" width="64" height="64" alt="yanstd888"><br><sub><b>yanstd888</b></sub></a><br><sub title="Added SuperToken, Corrected SuperToken">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/94">#94</a> <a href="https://github.com/nejib1/Free-LLM/issues/104">#104</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/builditomi-founder"><img src="https://avatars.githubusercontent.com/u/361274742?v=4&s=80" width="64" height="64" alt="builditomi-founder"><br><sub><b>builditomi-founder</b></sub></a><br><sub title="Added Arka (BuildItOmi), Corrected Arka (BuildItOmi)">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/96">#96</a> <a href="https://github.com/nejib1/Free-LLM/issues/105">#105</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JaredStivala"><img src="https://avatars.githubusercontent.com/u/155894074?v=4&s=80" width="64" height="64" alt="JaredStivala"><br><sub><b>JaredStivala</b></sub></a><br><sub title="Added DropRouter">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/97">#97</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/geoff-jiang"><img src="https://avatars.githubusercontent.com/u/133423015?v=4&s=80" width="64" height="64" alt="geoff-jiang"><br><sub><b>geoff-jiang</b></sub></a><br><sub title="Router tests run on every pull request">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/91">#91</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/AntiRefusalAPI"><img src="https://avatars.githubusercontent.com/u/370373721?v=4&s=80" width="64" height="64" alt="AntiRefusalAPI"><br><sub><b>AntiRefusalAPI</b></sub></a><br><sub title="Added Anti-Refusal">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/100">#100</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/borroza"><img src="https://avatars.githubusercontent.com/u/75642601?v=4&s=80" width="64" height="64" alt="borroza"><br><sub><b>borroza</b></sub></a><br><sub title="Added NexRoute">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/103">#103</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/slammingprogramming"><img src="https://avatars.githubusercontent.com/u/137578700?v=4&s=80" width="64" height="64" alt="slammingprogramming"><br><sub><b>slammingprogramming</b></sub></a><br><sub title="AetherComputee sign-in report">🐛 回報 <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/deepa-wagent"><img src="https://avatars.githubusercontent.com/u/350852977?v=4&s=80" width="64" height="64" alt="deepa-wagent"><br><sub><b>deepa-wagent</b></sub></a><br><sub title="Added AI API">🔍 資料 <a href="https://github.com/nejib1/Free-LLM/issues/108">#108</a></sub></td></tr>
</table>

**想讓你的名字出現在這裡？** 回報一個變動的免費額度、新增提供商、改進指南，或在 Router 中認領一個 [`good first issue`](https://github.com/nejib1/Free-LLM/labels/good%20first%20issue)。
<!--CONTRIBUTORS:END-->

---

## 連結與支援

- 🌐 [free-llm.com](https://free-llm.com) · 🧠 [免費模型](https://free-llm.com/models) · 🆚 [比較](https://free-llm.com/compare) · 📚 [指南](https://free-llm.com/guides/) · 📰 [更新紀錄](https://free-llm.com/changelog)（[RSS](https://free-llm.com/changelog-feed)）
- 🧩 [JSON 目錄](https://free-llm.com/catalog.json) · ⚡ [Router](https://free-llm.com/router) · ➕ [提交提供商](https://free-llm.com/submit) · 🏆 [名人堂](https://free-llm.com/hall-of-fame)
- 💬 問題與想法：[GitHub Discussions](https://github.com/nejib1/Free-LLM/discussions) · 🐛 錯誤與更正：[issues](https://github.com/nejib1/Free-LLM/issues/new/choose)（[該用哪個表單？](SUPPORT.md)） · 🔒 資安問題：[SECURITY.md](SECURITY.md) · 🤝 [行為準則](CODE_OF_CONDUCT.md)
- 🤝 贊助本專案：[了解方式](https://free-llm.com/advertise)。贊助版位一律明確標示，絕不影響排名。

如果這份清單幫你省了時間，按一個 ⭐ 能幫助更多人找到它。

[![Star History Chart](https://api.star-history.com/svg?repos=nejib1/Free-LLM&type=Date)](https://star-history.com/#nejib1/Free-LLM&Date)

**授權：** MIT，見 [LICENSE](LICENSE)。

---

<p align="center"><sub>表格依線上目錄自動重建 — 最後更新：<!--LASTSYNC:START-->2027-01-02<!--LASTSYNC:END--></sub></p>
