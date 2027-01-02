<h1 align="center">Free-LLM — 所有免费 LLM API，一处查齐</h1>
<!--STATS:START-->
  <p align="center"><strong>来自 98 个提供商的 610+ 免费 LLM 模型</strong> — 几秒钟内发现、对比并配置免费模型，另有 9 款本地/自托管工具供无限私密使用。</p>
<!--STATS:END-->

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><strong>🌐 在线目录：free-llm.com</strong></a> ·
  <a href="https://free-llm.com/models" target="_blank" rel="noopener">免费模型</a> ·
  <a href="https://free-llm.com/new-free-models" target="_blank" rel="noopener">本月新增</a> ·
  <a href="https://free-llm.com/router" target="_blank" rel="noopener">⚡ Router</a> ·
  <a href="https://free-llm.com/integrations" target="_blank" rel="noopener">工具接入</a> ·
  <a href="https://free-llm.com/guides" target="_blank" rel="noopener">指南</a> ·
  <a href="https://free-llm.com/changelog" target="_blank" rel="noopener">更新日志</a> ·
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
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-home.webp" width="900" alt="free-llm.com：免费 LLM API 目录，含限额、是否需要信用卡和每日实测"></a>
</p>

免费 LLM API 每周都在变化：模型下线、免费额度开始要求绑卡、试用悄悄结束。本仓库把这些变化全部记录下来。下面的每张表格都**每晚根据 [free-llm.com](https://free-llm.com) 的数据库自动重建**，每个提供商都对照其官方价格页、文档或公开模型列表核实过。你在这里看到的，就是今天真正可用的。

- 🔎 **查找**：哪些提供商免费、免费哪些模型、限制是多少
- 💳 **看清门槛**：每一项都标明是否需要信用卡、手机号、邮箱，或什么都不需要
- ⚡ **直接上手**：Base URL、每个提供商的可运行代码，以及 Claude Code、Codex、Cursor、OpenCode 的配置
- 🔁 **不再碰壁**：[Free-LLM Router](#-free-llm-router把许多小额免费套餐合成一个大的) 把你所有的免费密钥汇聚到一个地址
- 🤖 **接入你的技术栈**：[15 个框架的入门示例](code-examples/frameworks/)（LangChain、CrewAI、Vercel AI SDK、n8n…）、给 Claude 等智能体用的 [Agent Skill](skills/free-llm-apis/SKILL.md)，以及[完整数据集 JSON](data/providers.json)（国内可用镜像见下文）
- 🧩 **直接拿来用**：[10 个免费 AI 应用](apps/)，每个只有一个短文件（PDF 问答、联网研究助手、Telegram 机器人、代码审查、YouTube 摘要、语音笔记…）
- 📡 **今天还能用吗**：每天实测每个服务商，见 [STATUS.md](STATUS.md) 或 [free-llm.com/status](https://free-llm.com/status)

> ⭐ **如果这份清单帮你节省了时间，请给仓库点个 Star。** 这是其他开发者发现它的方式，也让这份清单得以持续维护。

<details>
<summary><strong>目录</strong></summary>

- [🚀 从这里开始：当前最佳免费选择](#-从这里开始当前最佳免费选择)
- [🧠 提供商最多的免费模型](#-提供商最多的免费模型)
- [📰 最近更新](#-最近更新)
- [⚡ Free-LLM Router：把许多小额免费套餐合成一个大的](#-free-llm-router把许多小额免费套餐合成一个大的)
- [快速开始：30 秒发出第一个请求](#快速开始30-秒发出第一个请求)
- [用免费模型驱动编程助手](#用免费模型驱动编程助手)
- [提供商目录](#提供商目录)
- [速查表：Base URL 与 API Key](#速查表base-url-与-api-key)
- [我们如何保证准确](#我们如何保证准确)
- [常见问题](#常见问题)
- [指南](#指南)
- [代码示例](#代码示例)
- [🤖 给 AI 智能体和应用：Agent Skill 与 JSON 数据源](#-给-ai-智能体和应用agent-skill-与-json-数据源)
- [参与贡献](#参与贡献)
- [🙌 贡献者](#-贡献者)
- [链接与支持](#链接与支持)

</details>

---

## 🚀 从这里开始：当前最佳免费选择

不知道从哪里开始？每种常见需求给出一个好选择。各行来自实时数据：如果某个提供商不再免费，下一次夜间同步时会自动换成次优选项。

<!--TOPPICKS:START-->
| 你的需求 | 推荐 | 免费额度 | 免费模型 |
|:---|:---|:---|:---|
| 综合最佳（长上下文、图像） | **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 因模型而异（各模型限制现仅在 AI Studio 内显示）<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 H…<br><sub>[详情 →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite |
| 响应最快 | **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 无需绑卡</sub> | ⏱️ chat 模型和 Whisper 10 RPM；多数 chat 模型 8K TPM<br>📅 gpt-oss / Qwen 每个模型 100 请求/天及 200K tokens/天 | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
| 一个密钥用众多免费模型 | **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 20 请求/分钟<br>📅 50 请求/天（充值 $10 后最多 1000） | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3 |
| 大型开源模型（GLM、Kimi、Nemotron） | **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 手机验证</sub> | ⏱️ 约 40 RPM（因模型而异，未公布） | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro |
| 无需注册直接试用 | **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 免费模型每 IP 每小时 200 次请求（允许匿名使用）<br>📅 仅限默认免费模型 | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B |
| Claude Code（原生 Anthropic 接口） | **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 约 1 请求/秒（Flash 模型）<br>📅 约 1,000 请求/天（Flash 层级） | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| 一个免费套餐覆盖文本、图像和语音 | **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 o…<br>📅 每天 10,000 neurons<br><sub>[详情 →](https://free-llm.com/provider/cloudflare-workers-ai)</sub> | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| 欧盟境内托管 | **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 每 IP 每模型 2 RPM（匿名，免费）；使用 key 时 400 RPM（按量付费） | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| 无限且私密（在你的电脑上运行） | **[Ollama](https://free-llm.com/provider/ollama)**<br><sub>🟢 无需绑卡</sub> | 无限制：取决于你的硬件 | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
<!--TOPPICKS:END-->

**注册要求图例：** 🟢 无需绑卡 · ✉️ 邮箱注册 · 📱 手机验证 · 💳 需绑卡（通常不扣费）

---

## 🧠 提供商最多的免费模型

同一个开源模型往往在多个提供商处都免费。如果其中一家限流或下架了该模型，换一家即可。🟢 = 该提供商无需绑卡。

<!--TOPMODELS:START-->
| 模型 | 免费提供商数 | 推荐入口 | 上下文 |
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

**→ 全部免费模型，可按名称、上下文和视觉能力搜索：[free-llm.com/models](https://free-llm.com/models)**

---

## 📰 最近更新

<!--WHATSNEW:START-->
- `2027-01-01` ⛔ **[DropRouter](https://free-llm.com/provider/droprouter)** — 免费额度已结束
- `2027-01-01` ⛔ **[Runcrate](https://free-llm.com/provider/runcrate)** — 免费额度已结束
- `2027-01-01` 🆕 **[AI API](https://free-llm.com/provider/ai-api)** — 新增免费服务商
- `2027-01-01` 🆕 **[UncensoredAI](https://free-llm.com/provider/uncensoredai)** — 新增免费服务商
- `2027-01-01` 🆕 **[OpenCSG](https://free-llm.com/provider/opencsg)** — 新增免费服务商
- `2027-01-01` 🆕 **[Adaption](https://free-llm.com/provider/adaption-labs)** — 新增免费服务商
- `2027-01-01` 🆕 **[TokenRouter](https://free-llm.com/provider/tokenrouter)** — 新增免费服务商
- `2026-12-31` ⛔ **[SuperToken](https://free-llm.com/provider/supertoken)** — 免费额度已结束
- `2026-12-31` ⛔ **[Inferaft](https://free-llm.com/provider/inferaft)** — 免费额度已结束
- `2026-12-31` 🆕 **[Reflection AI](https://free-llm.com/provider/reflection-ai)** — 新增免费服务商
- `2026-12-31` 🆕 **[LG EXAONE](https://free-llm.com/provider/lg-exaone)** — 新增免费服务商
- `2026-12-31` 🆕 **[NexRoute](https://free-llm.com/provider/nexroute)** — 新增免费服务商

**→ 完整记录: [FREE-TIER-CHANGELOG.md](FREE-TIER-CHANGELOG.md) · [free-llm.com/changelog](https://free-llm.com/changelog) · [RSS](https://free-llm.com/changelog-feed)**
<!--WHATSNEW:END-->

---

## ⚡ Free-LLM Router：把许多小额免费套餐合成一个大的

上面每个提供商都只给一个*小*的免费套餐，各有各的密钥和限制。Router 把它们叠加起来：你的应用或编程代理只需连接你电脑上的**一个** OpenAI / Anthropic 兼容地址，每个请求都会发往此刻可用的免费模型。某家繁忙或额度用完时，下一家立即接上。

```bash
irm https://free-llm.com/install.ps1 | iex        # Windows（PowerShell）
curl -fsSL https://free-llm.com/install.sh | sh    # macOS / Linux
# 无需安装 Node.js，无需管理员权限；已有 Node.js 18+ 也可用：npm install -g github:nejib1/Free-LLM
free-llm                                # 引导式设置，然后打开 http://localhost:4000
free-llm setup claude                   # 让 Claude Code 使用免费模型（也支持 codex、opencode、aider）
```

<p align="center"><a href="router/README.md"><img src="router/docs/dashboard.png" width="760" alt="Free-LLM Router dashboard"></a></p>

- **试用无需任何注册**：无需账号、无需信用卡；只要还有提供商支持免账号访问（见 [free-llm.com/router](https://free-llm.com/router)），完全不需要 API 密钥也能用。免费密钥只是让它更快。
- **一个地址，所有免费密钥**：支持 OpenAI、Anthropic Messages、Codex Responses、Ollama 和 MCP 接口
- **自动更新**：提供商列表当天跟随 free-llm.com 更新，失效的套餐会自动移除
- **本地且私密**：在你的电脑上运行，密钥加密保存，只发送给对应的提供商；无需账号、无遥测、零依赖

**→ [工作原理](router/README.md)** · [free-llm.com/router](https://free-llm.com/router) · [版本说明](CHANGELOG.md)

---

## 快速开始：30 秒发出第一个请求

大多数提供商都提供 **OpenAI 兼容接口**，所以任何接受 Base URL 和 API Key 的 SDK 或工具都能用：替换这两个值即可，代码不用改。示例使用 Groq（无需绑卡，每个模型每分钟 10 次、每天 100 次请求），请先[获取密钥](https://console.groq.com/keys)。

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
    messages=[{"role": "user", "content": "用一句话解释什么是速率限制。"}],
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
  messages: [{ role: "user", content: "用一句话解释什么是速率限制。" }],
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

**更换提供商** = 修改 `base_url`、密钥和模型 ID，三者都在[速查表](#速查表base-url-与-api-key)和各提供商页面上。收到 HTTP `429` 表示达到了免费上限：等待时间窗口重置，或切换到其他提供商（[指南](https://free-llm.com/guides/free-llm-fallback-system)），或交给 [Router](#-free-llm-router把许多小额免费套餐合成一个大的) 自动处理。

---

## 用免费模型驱动编程助手

| 工具 | 方法 | 指南 |
|:---|:---|:---|
| **Claude Code** | 需要 Anthropic Messages API：使用有原生 Anthropic 接口的提供商（OpenRouter、Z.AI、FreeInference、本地 Ollama）、LiteLLM 代理，或 `free-llm setup claude` | [`claude-code.md`](code-examples/claude-code.md) |
| **Codex CLI** | 在 `~/.codex/config.toml` 中添加提供商，并设置 `wire_api = "chat"` | [`codex.md`](code-examples/codex.md) |
| **Cursor** | Settings → Models → 覆盖 OpenAI Base URL，添加模型 ID | [`cursor.md`](code-examples/cursor.md) |
| **OpenCode** | 使用 `/connect`，或为每个提供商设置环境变量 | [`opencode.md`](code-examples/opencode.md) |

代理会话会连续发送大量请求，每分钟 20–30 次的套餐很快就会被限流。请选择速度快的提供商（Groq、NVIDIA NIM），用 Router 分摊负载，或运行本地模型。

---

## 提供商目录

免费访问分为三类，因为它们随时间的变化方式完全不同。每个提供商名称都链接到 free-llm.com 上的页面，包含全部免费模型、准确限制、设置步骤和社区备注。

想要搜索、筛选和排序？[在线目录](https://free-llm.com)以卡片或表格展示同一份数据，并每天对每个提供商做一次实测：

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-directory.webp" width="900" alt="free-llm.com provider table: sign-up, top model, free limits and live check"></a>
</p>

### ⚡ 永久免费额度

持续可用的免费访问，有速率限制；额度不会用完，而是定期重置。

<!--TABLE:PERMANENT:START-->
| 提供商 · 注册要求 | 免费额度与限制 | 主要模型 |
|:---|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 因模型而异（各模型限制现仅在 AI Studio 内显示）<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 Hydrogen, Gemini 3.x Flash…<br>🗓️ 完全免费<br><sub>[详情 →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite, Gemini 3.5 Flash-Lite |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 无需绑卡</sub> | ⏱️ chat 模型和 Whisper 10 RPM；多数 chat 模型 8K TPM<br>📅 gpt-oss / Qwen 每个模型 100 请求/天及 200K tokens/天<br>🗓️ 永久免费 | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B, Whisper Large v3 |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 手机验证</sub> | ⏱️ 约 40 RPM（因模型而异，未公布） | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro, Nemotron 3 Nano Omni 30B (reasoning) |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 on embeddings<br>📅 每天 10,000 neurons<br>🗓️ 约 300,000 neurons/月 | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GLM 4.7 Flash |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 20 请求/分钟<br>📅 1,000 API 调用/月（试用 key）<br>🗓️ 1,000 API 调用/月（试用 key，非商业） | Command A (111B), Command A Vision, Command A Reasoning, Command R+ (08-2024) |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 约 1 请求/秒（Flash 模型）<br>📅 约 1,000 请求/天（Flash 层级）<br>🗓️ 免费层级持续提供，可能变更 | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 免费模型每 IP 每小时 200 次请求（允许匿名使用）<br>📅 仅限默认免费模型<br>🗓️ 免费方案，永不过期 | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B, Particle-1 |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 每 IP 每模型 2 RPM（匿名，免费）；使用 key 时 400 RPM（按量付费）<br>🗓️ No monthly cap on anonymous access | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GPT OSS 20B |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 手机验证</sub> | ⏱️ 并发数根据平台负载动态限制<br>📅 200 Magicubes per day at login, +50 with a linked Alibaba Cloud account; about 0.5, 1 or 2 per…<br>🗓️ 免费，无需计费<br><sub>[详情 →](https://free-llm.com/provider/modelscope)</sub> | DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash, DeepSeek V4.1 Flash (1214), Qwen3.8 27B |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 未公布（“慷慨配额”；限流时返回 HTTP 429）<br>📅 未公布每日上限 | DeepSeek V4 Flash, Qwen3.6 35B A3B, BGE-M3 (embeddings) |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 手机验证</sub> | ⏱️ 免费模型的固定限制，登录后在控制台显示<br>📅 未在公开网站公布<br>🗓️ 身份验证后可使用免费模型 | Qwen3.5 4B, GLM-Z1 9B, Qwen2.5 7B Instruct, GLM-4 9B 0414 |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 手机验证</sub> | ⏱️ 免费 Flash 模型并发较低（据报告 GLM-4.7-Flash 为 1 并发请求） | GLM-4.7-Flash, GLM-4.5-Flash, GLM-4-Flash-250414, GLM-4.6V-Flash (vision) |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 需要 API 密钥（已移除匿名访问）；无需卡片<br>📅 免费用量由仪表板赚取的 Quest Pollen 支付<br>🗓️ 免费用量由仪表板赚取的 Quest Pollen 支付 | GLM 5.3 Flash, GPT-OSS 20B, DeepSeek V4.1 Flash 1017, Kimi K2.6 |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 30 requests per minute<br>📅 200,000 tokens per day, shared across free models<br>🗓️ No separate monthly limit stated | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 26B, GPT-OSS 20B |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 基于队列；匿名请求优先级最低，注册用户可通过 kudos 获得优先权<br>📅 无固定上限（志愿者容量） | Qwen3.8 Flash Next, L3 8B Stheno v3.2, Llama 3.2 3B Instruct |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 30 requests/min and 4 concurrent requests per key (provider-stated) | Qwen3 14B, Qwen3 32B FP8, Qwen2.5 14B Instruct |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 无需绑卡</sub> | ⏱️ 30 RPM<br>📅 500 requests/day（2026年11月2日起创建的账号约100/day）<br>🗓️ 免费方案，无需信用卡，2个API keys | plugsky-micro, plugsky-lite |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ :free 模型 5 RPM<br>📅 每天 200 次请求<br>🗓️ Starter 方案免费，共享队列 | Gemma 4 26B A4B IT ChimeraX (free), Gemma 4 26B A4B IT Darksoul (free), Gemma 4 26B A4B IT Luminous (free), Gemma 4 26B A4B IT Moonlight (free) |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 基准速率限制（未公布数值） | MiniMax M3, MiniMax M2.5, Nemotron 3 Ultra, Auto router |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 每用户 10 请求/分钟（可申请提升：sealion@aisingapore.org） | Qwen SEA-LION v4.5 27B Instruct, Llama SEA-LION v3.5 70B Reasoning, Qwen SEA-LION v5 27B, SEA-Guard (safety) |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 据第三方列表，每账户约 30 RPM（视频 2 RPM） | Agnes 3.0 Flash, Agnes Video 2.5 Flash (video), Agnes Image 2.1 Flash (image), Agnes Image 2.5 Flash (image) |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 每秒 5 次请求、200 RPM（文本模型）；OCR 为 20 RPM<br>📅 未公布每日上限 | Typhoon 2.5 30B A3B Instruct, Typhoon OCR 1.5, Typhoon ASR Realtime (speech to text) |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ Not published; can vary by account<br>🗓️ No subscription fee | DeepSeek V4.1 Flash 1214 (free), Nemotron 3 Nano Omni 30B (free) |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 60 requests/min and 5 concurrent requests per end user<br>📅 1,000 requests per end user per UTC day<br>🗓️ $0 managed tier; workspace-level circuit breakers also apply | Kado Standard (DeepSeek-V4.1-Flash-1017) |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ Requests and tokens per minute, shown only in the console<br>🗓️ Free for a limited time (30 days' notice promised before fees) | Raon-1 Mini |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ 邮箱注册</sub> | ⏱️ 按组织、按模型 RPM/TPM（仅在控制台显示数值） | Qwen3.5 4B (free) |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 手机验证</sub> | ⏱️ 120,000 points per rolling 5 hours<br>📅 1,200,000 points per rolling week, plus a separate Flash-Lite pool (60,000 per 5 hours, 600,00…<br><sub>[详情 →](https://free-llm.com/provider/sensenova)</sub> | SenseNova 6.8 Flash Lite, SenseNova 6.9 Flash, DeepSeek V4.1 Flash (1214), GLM-5.3 |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 手机验证</sub> | ⏱️ HTTP 文档未公布<br>📅 未公布（Lite 免费） | Spark Lite |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 需绑卡</sub> | 📅 20,000 tokens a day<br>🗓️ 免费，无需计费 | Aion 2.0, Aion 3.0 Mini, Aion 3.5 Mini |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 需绑卡</sub> | ⏱️ 标准速率限制（未公布具体数值）<br>📅 仅免费模型（无月度赠金）<br>🗓️ $0 plan for the free models inside Hermes Agent | Upstage Solar Mini 4.5 |
<!--TABLE:PERMANENT:END-->

### 💰 可续期额度

按天或按月自动补充的免费额度（积分、token 或 neurons）。

<!--TABLE:RENEWABLE:START-->
| 提供商 · 注册要求 | 免费额度与限制 | 主要模型 |
|:---|:---|:---|
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 无需绑卡</sub> | 🎁 50 请求/天（充值 $10 后最多 1000）<br>⏱️ 20 请求/分钟 | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3, Nemotron 3.5 Super VL |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ 邮箱注册</sub> | 🎁 $5/月<br>⏱️ 每模型限额低于付费层级（超额返回 429） | GPT-OSS 120B, GLM-4.7 Flash, Nemotron 3.5 Lightning (free), Llama 3.3 70B |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 无需绑卡</sub> | 🎁 200 请求/天（新组织）/ 1,000/天（付费组织），免费模型共享<br>⏱️ 免费模型 20 RPM（付费组织 60 RPM） | Gemma 4 31B IT, Nemotron 3.5 Lightning 30B A3B, Nemotron 3 Nano Omni Reasoning, NVIDIA Nemotron 3 Ultra |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 无需绑卡</sub> | 🎁 Daily budget shared by all accounts; when used up, free requests are refused until 00:00 UTC<br>⏱️ 20 requests per minute, 4 concurrent requests per account | gpt-oss-120b, Gemma 4 31B IT, DeepSeek V4.1 Flash 1214, GLM 4.7 Flash |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 无需绑卡</sub> | — | MiniMax M3, MiniMax M2.7, DeepSeek Flash, DeepSeek V4 Pro |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 无需绑卡</sub> | 🎁 50 text requests, 5 images and 3 videos per day<br>⏱️ Not published for the free tier | Gemma 4 31B IT, Qwen3.5 9B, Trinity Mini |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 无需绑卡</sub> | 🎁 Not specified<br>⏱️ Not specified | Inola Decider Mini, Inola Resolver, Inola Cordon Mini |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 无需绑卡</sub> | 🎁 20 requests and 10,000 tokens per account (60 requests and 30,000 tokens with Telegram linked)…<br>⏱️ 1 request per second per key, one request at a time<br><sub>[详情 →](https://free-llm.com/provider/nexroute)</sub> | Granite 4.0 H Micro, BGE Base EN v1.5 |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 无需绑卡</sub> | 🎁 50 requests/day without top-up, reset at 00:00 UTC<br>⏱️ 10 RPM without top-up | GLM 5.3 Flash (Free), DeepSeek V4.1 Flash 1214 (Free) |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 无需绑卡</sub> | 🎁 No daily limit published<br>⏱️ No per-minute limit published; standard route (providers measured at 60 tok/s or more) | DeepSeek V4.1 Flash |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 无需绑卡</sub> | 🎁 200 requests/day per person (3,000/day shared by all users), resets at 00:00 UTC<br>⏱️ 6 requests/minute, 2 concurrent per person | Qwen3 14B |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ 邮箱注册</sub> | 🎁 每账户 100 请求/天和 1M tokens/天（部分模型 500 RPD，例如 glm-4.7-flash-free、coding-minimax-m3-free）<br>⏱️ 多数 *-free 路由每账户 5 RPM | Gemma 4 26B A4B IT (free), Gemma 4 31B IT (free), GLM 5.3 (free), GLM 4.7 Flash (free) |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ 邮箱注册</sub> | 🎁 100 requests/day per account<br>⏱️ 10 requests/minute per account | Gemma 4 26B A4B, GLM 5.3, Gemma 4 31B, Nemotron 3.5 Super VL |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ 邮箱注册</sub> | 🎁 Tier 1：50-500 免费模型请求/天（因模型而异）<br>⏱️ Tier 1（免费）：20-200 RPM | GLM 4.7 Flash (needs a $1 deposit), Mistral Small 3.2 24B, L3 8B Stheno v3.2, Manta Pro 1.0 (needs a $1 deposit) |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ 邮箱注册</sub> | 🎁 No daily quota published<br>⏱️ Free models: 10 requests/minute, 1 or 2 at a time; not published for the trial credit | DeepSeek V4.1 Flash 1214, Kimi K3.1 Pro, MiniMax M3.1 Flash, Kimi K3.1 Pro Abliterated |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ 邮箱注册</sub> | 🎁 按模型的每日配额（例如 dated previews 上 200K tokens/天）<br>⏱️ 未公布；账号前 24 小时配额较低 | DeepSeek V4.1 Flash, Nemotron 3.5 Super VL (free), Qwen3.8 Flash Next, Nemotron 3 Ultra 550B |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ 邮箱注册</sub> | 🎁 25 free calls a day in total<br>⏱️ Up to 20 calls/hour per model (each model shows its own limit); one free request at a time | Qwen3.5 0.8B, Qwen3.5 2B, Granite 3.3 2B, EmbeddingGemma 2 270M |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ 邮箱注册</sub> | 🎁 Large group 5 requests/day (20 after a top-up); small group 50 requests/day (1,000 after a top…<br>⏱️ Large-model group: 2 RPM; small-model group: 20 RPM<br><sub>[详情 →](https://free-llm.com/provider/poixe-aipoixe-ai)</sub> | GPT OSS 120B, GPT OSS 20B, GPT-4o mini, GPT-4.1 mini |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ 邮箱注册</sub> | 🎁 5M tokens per day (claimed manually in the console); claude-fable-5.2 and glm-5.4 share 1M tok…<br>⏱️ 5 RPM, 5 concurrent requests<br><sub>[详情 →](https://free-llm.com/provider/aethercomputee)</sub> | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.4, MiMo 2.6 Flash |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ 邮箱注册</sub> | 🎁 每天 60 个加权单位（有额度时 120），00:00 UTC 重置<br>⏱️ 10 RPM（有任何额度时 20 RPM），2 个并发请求 | Nemotron 3.5 Lightning (free), Glyph Cluster (stealth), DeepSeek Flash (free), Qwen3.7 Flash |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ 邮箱注册</sub> | 🎁 每个账号 50 requests/day，免费模型共享，07:00 WIB 重置<br>⏱️ 5 requests/minute（免费模型） | Gemma 4 26B, GLM 4.7 Flash, SEA-LION 27B |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ 邮箱注册</sub> | 🎁 免费额度，按滚动 7 天周期重置<br>⏱️ 每账户每分钟 60 次、每小时 1,800 次请求（每 IP 每分钟 100 次、每小时 3,000 次） | DeepSeek V4.1 Flash, MiMo V2.6 Flash, TH-Rudder |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ 邮箱注册</sub> | 🎁 免费模型的每小时/每日请求和 token 配额（按账号计，未公布具体数值）<br>⏱️ 因账户而异（通过 GET /v1/rate-limit 读取） | Llama 3.1 8B Free, Gemma E4B Free |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ 邮箱注册</sub> | 🎁 Not published; higher if you let LG use your data for training<br>⏱️ Not published: each answer gives your limits in its headers | K-EXAONE 2.5 |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ 邮箱注册</sub> | 🎁 每天重置（仅限 Flash 模型）<br>⏱️ 每日使用额度（数量未公布） | DeepSeek V4.1 Flash |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ 邮箱注册</sub> | 🎁 $1 免费额度，每 4 周刷新<br>⏱️ 1 并发请求（开放模型）；10 请求/秒（闭源模型） | See provider |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 手机验证</sub> | 🎁 每日上限按 points（pts）计，按账号；00:00 UTC+8 重置<br>⏱️ 每个账号 20 RPM，每个 API key 30 RPM，每个 IP 120 RPM，每个 key 8 concurrent requests | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 手机验证</sub> | 🎁 No daily limit published<br>⏱️ 网络限制（见 docs.gonkabroker.com Limits & Quotas） | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 手机验证</sub> | 🎁 每用户 100 免费调用/天（免费体验访问 token） | GLM 5.3 Flash, DeepSeek V4 Flash 0731 |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 手机验证</sub> | 🎁 1M tokens/day on DeepSeek V4.1 Flash, 4M on other chat models, per organization, reset at 00:0…<br>⏱️ 2.5 to 20 requests/minute depending on the model (2.5 on DeepSeek V4.1 Flash 1214)<br><sub>[详情 →](https://free-llm.com/provider/munito-ai)</sub> | DeepSeek V4.1 Flash 1214 |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 需绑卡</sub> | 🎁 见提供商<br>⏱️ 120 calls/minute per key for each kind of call; 1 concurrent call on free accounts | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma 4 26B, Qwen3.8 27B |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 需绑卡</sub> | 🎁 每月 $5 免费额度（需绑定支付方式）<br>⏱️ Free 计划未公布（flex window 最宽松） | GLM 5.3 Flash, GLM 5.3, Gemma 4 31B IT, Kimi K3 |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 需绑卡</sub> | 🎁 300,000 tokens/月 + 20 CUH/月<br>⏱️ 约 2 请求/秒（Lite） | GPT-OSS 120B, Llama 3.3 70B Instruct, Mistral Small 3.1 24B, Granite 4 H Small |
| **[Modal](https://free-llm.com/provider/modal)**<br><sub>💳 需绑卡</sub> | 🎁 见提供商<br>⏱️ No per-token quota; Starter allows up to 10 concurrent GPUs | GPT-OSS 120B, Gemma 4 26B A4B IT, Qwen3.5 9B, Qwen3.6 27B |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 需绑卡</sub> | 🎁 Daily allowance shown in your account<br>⏱️ Requests and tokens per minute, shown in the headers of each answer | Beam 1.0 |
<!--TABLE:RENEWABLE:END-->

### 🎁 一次性试用额度

注册时一次性发放的额度，用完即止。适合在付费前试用大模型。

<!--TABLE:TRIAL:START-->
| 提供商 · 注册要求 | 免费额度 | 主要模型 |
|:---|:---|:---|
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 需绑卡</sub> | 🎁 添加已验证支付方式后 $5（30 天后过期）<br>⌛ 30 天 | GPT OSS 120B, Qwen 3.8 27B, Inkling 2 Small |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 需绑卡</sub> | 🎁 100 万 tokens（+60 分钟音频转写），所有无服务器模型<br>⌛ 一次性 | GPT-OSS 120B, DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash (1214), Gemma 4 26B A4B IT |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ 邮箱注册</sub> | 🎁 $1 starter credit for new accounts<br>⌛ 一次性 | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.3, Kimi K3.1 Pro |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ 邮箱注册</sub> | 🎁 ~1M tokens per model, 90 days (Singapore region; selected models, list last reduced Dec 23, 20…<br>⌛ 每模型一次性<br><sub>[详情 →](https://free-llm.com/provider/qwen-alibaba)</sub> | Qwen3.8 Flash, Qwen3.8 Max, Qwen4 Max, Qwen4 35B A3B |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 无需绑卡</sub> | 🎁 Trial credit at sign-up ($30 mentioned by Baseten in November 2026) | GLM 5.3 Flash, GPT OSS 120B, GLM 5.3, DeepSeek V4.1 Flash 1214 |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 无需绑卡</sub> | 🎁 10M free tokens per new API key, non-commercial use<br>⌛ One-time, per key | Jina Embeddings v5 Text Small, Jina Embeddings v5 Text Nano, Jina Embeddings v5 Omni Small, Jina Embeddings v3 |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 无需绑卡</sub> | — | GLM 5.3 Flash (Uncensored), Gemma 4 26B (Uncensored), GLM 5.3 (Uncensored), DeepSeek V4.1 Flash 1214 (Uncensored) |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 无需绑卡</sub> | 🎁 $0.20 at sign-up<br>⌛ 30 天 | DeepSeek V4.1 Flash (Uncensored), DeepSeek V4.1 Flash (Uncensored Fast), GLM-5.3 (Uncensored), Kimi K3.1 Pro (Uncensored) |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 无需绑卡</sub> | 🎁 5 euros at sign-up<br>⌛ 90 天 | GPT-OSS 120B, Gemma 4 31B IT, GLM-5.3, MiniMax M3.1 Flash |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 无需绑卡</sub> | 🎁 50 requests and $0.50 of usage a day<br>⌛ 10 days | GPT-OSS 120B, Gemma 4 31B IT, DeepSeek V4 Flash, Qwen3.6 27B |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 无需绑卡</sub> | 🎁 $2 at sign-up<br>⌛ 364 days | LFM3 1.7B, LFM3 VL 2B, LFM3 Omni 2B, LFM2.5 24B A2B |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 无需绑卡</sub> | 🎁 注册赠送 100 免费额度（约 $1，按 $0.01/额度）<br>⌛ 一次性，之后按量付费 | Gemma 4 26B A4B IT, Qwen3.8 27B, Qwen3.5 0.8B, DiffusionGemma 26B A4B |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 无需绑卡</sub> | — | DeepSeek V4.1 Flash 1214 (Abliterated) |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 无需绑卡</sub> | 🎁 10M tokens per account, once | Arka 1.3 Max |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 无需绑卡</sub> | — | Huihui Qwen3.8 27B Abliterated |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ 邮箱注册</sub> | 🎁 5 points at sign-up<br>⌛ 30 天 | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ 邮箱注册</sub> | 🎁 amount not published<br>⌛ Unused credits do not expire | GLM-5.3 Flash, Gemma 4 26B A4B, Gemma 4 31B, Qwen4 35B A3B |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ 邮箱注册</sub> | — | GLM 5.3 Flash, GLM 5.3, DeepSeek V4.1 Flash 1214, Kimi K3 |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ 邮箱注册</sub> | 🎁 200M free tokens per current model (voyage-4, code-4, rerank-3); 50M on finance and law<br>⌛ 每个账号每个模型一次性 | Voyage 4 Large, Voyage 4, Voyage 4 Lite, Voyage Multimodal 3.5 |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ 邮箱注册</sub> | 🎁 $1 at sign-up | GLM 5.3 Flash, DeepSeek V4.1 Flash, Kimi K3.1 Pro, DeepSeek V4.1 Flash Uncensored |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ 邮箱注册</sub> | 🎁 Starting credit, amount not published | GLM 5.3 Flash, GPT OSS 120B, DeepSeek V4.1 Flash, Qwen 3.8 27B |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ 邮箱注册</sub> | 🎁 $2 at sign-up | Qwen SEA-LION v5 27B, Gemma SEA-LION v4 27B IT, Apertus v1.5 70B, ALIA 40B Instruct |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ 邮箱注册</sub> | 🎁 100M tokens, once per account | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ 邮箱注册</sub> | 🎁 30 free API calls, once per account | GPT-4o (via Coze), Gemini 1.5 Pro (via Coze) |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ 邮箱注册</sub> | 🎁 免费层配额访问，无需结算账号<br>⌛ 新 Google Cloud 用户最长 90 天 | Gemini 3.1 Pro Preview, Gemini 3 Flash Preview |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ 邮箱注册</sub> | 🎁 $2 free voucher on signup<br>⌛ 一次性 | Kimi K2.7 Code |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ 邮箱注册</sub> | 🎁 部分模型有限免费次数<br>⌛ 一次性 | See provider |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 手机验证</sub> | 🎁 30 天试用，每天 1M tokens，无需信用卡<br>⌛ 30 天 | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 31B, GLM-5.3 |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 手机验证</sub> | 🎁 500K tokens per model, once | Doubao Seed 2.1 Pro, Doubao Seed 2.1 Turbo, Doubao Seed Evolving |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 手机验证</sub> | 🎁 1,000 credits, once | Qwen3.6 Plus, LingDT 3.0 Flash |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 手机验证</sub> | 🎁 注册赠送 INR 100 免费额度<br>⌛ One-time; credits never expire | Sarvam 105B, Sarvam 105B Conversations |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 需绑卡</sub> | 🎁 每个语言模型 1M 免费 tokens，每账户每模型一次<br>⌛ 90 days after claim (promo page; the docs say 1 year); campaign announced until December 31, 2…<br><sub>[详情 →](https://free-llm.com/provider/tencent-tokenhub)</sub> | See provider |
<!--TABLE:TRIAL:END-->

### 🖥️ 本地 / 自托管（无限、私密、永久免费）

| 工具 | 类型 | 亮点 |
|:---|:---|:---|
| [Ollama](https://ollama.com/) | CLI + API | 100+ 模型，支持 GPU 加速，OpenAI 兼容接口 |
| [LM Studio](https://lmstudio.ai/) | 桌面 GUI | 支持任意 GGUF 模型，内置模型浏览器，可离线使用 |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | C/C++ 引擎 | 运行任意 GGUF 模型，依赖极少 |
| [GPT4All](https://gpt4all.io/) | 桌面应用 | 纯 CPU 运行，无需 GPU，开源（自 2025 年 2 月起未再发布新版本） |
| [Jan.ai](https://jan.ai/) | 桌面应用 | 注重隐私，100% 离线的 ChatGPT 替代品 |
| [Off Grid AI Desktop](https://github.com/off-grid-ai/OGAD) | 桌面应用 | 用本地 GGUF 模型聊天、生成图像和搜索文件，提供兼容 OpenAI 的本地 API，核心采用 AGPL-3.0 |
| [KoboldCpp](https://github.com/LostRuins/koboldcpp) | 单文件可执行程序 | 针对创意写作优化，支持 GGUF |
| [llamafile](https://github.com/mozilla-ai/llamafile) | 单文件可执行程序 | 跨平台，llama.cpp + Cosmopolitan Libc 结合体 |
| [Text Generation WebUI](https://github.com/oobabooga/textgen) | Gradio 界面 | 高度可定制，适合高级本地实验 |
| [Rapid-MLX](https://github.com/raullenchai/Rapid-MLX) | 命令行 + API | 仅限 Apple Silicon Mac（MLX），提供兼容 OpenAI 和 Anthropic 的端点，Apache-2.0；默认发送匿名使用统计，用 `--no-telemetry` 启动可关闭 |
| [BentoML](https://github.com/bentoml/BentoML) | 推理平台 | 可在任意环境部署任意 AI/ML 模型，生产级 |

---

## 速查表：Base URL 与 API Key

当前所有免费的托管提供商，附可直接填入 OpenAI 兼容客户端的 Base URL 和创建密钥的链接。注册最简单的排在前面。

<!--TABLE:QUICKREF:START-->
| 提供商 · 注册要求 · API Key | OpenAI 兼容 Base URL |
|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://aistudio.google.com/)</sub> | `https://generativelanguage.googleapis.com/v1beta/openai` |
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://openrouter.ai/)</sub> | `https://openrouter.ai/api/v1` |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://console.groq.com/)</sub> | `https://api.groq.com/openai/v1` |
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 需绑卡 · [🔑&nbsp;密钥](https://cerebras.ai/inference)</sub> | `https://api.cerebras.ai/v1` |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://build.nvidia.com/explore/discover)</sub> | `https://integrate.api.nvidia.com/v1` |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://dash.cloudflare.com/)</sub> | `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1` |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://cohere.com/)</sub> | `https://api.cohere.ai/compatibility/v1` |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://z.ai/)</sub> | `https://api.z.ai/api/paas/v4` |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://kilo.ai/gateway)</sub> | `https://ai-gateway.kilo.ai/api/v1` |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 需绑卡 · [🔑&nbsp;密钥](https://console.scaleway.com/generative-api/models)</sub> | `https://api.scaleway.ai/v1` |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://endpoints.ai.cloud.ovh.net/)</sub> | `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1` |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://vercel.com/ai-gateway)</sub> | `https://ai-gateway.vercel.sh/v1` |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://fireworks.ai/)</sub> | `https://api.fireworks.ai/inference/v1` |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://bailian.console.alibabacloud.com/)</sub> | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://modelscope.cn)</sub> | `https://api-inference.modelscope.cn/v1` |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://requesty.ai/)</sub> | `https://router.requesty.ai/v1` |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://freeinference.org)</sub> | `https://freeinference.org/v1` |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://www.siliconflow.cn/pricing)</sub> | `https://api.siliconflow.cn/v1` |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://docs.bigmodel.cn/cn/guide/start/model-overview)</sub> | `https://open.bigmodel.cn/api/paas/v4` |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://aiapi.network/)</sub> | `https://aiapi.network/v1` |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://www.baseten.co/)</sub> | `https://inference.baseten.co/v1` |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://pages.edgeone.ai/use-cases/free-llm-api)</sub> | `https://ai-gateway.edgeone.link/v1` |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://jina.ai/embeddings/)</sub> | `https://api.jina.ai/v1` |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://uncensoredai.click/)</sub> | `https://api.uncensoredai.click/v1` |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://bf16.ai/)</sub> | `https://api.bf16.ai/v1` |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://infercom.ai)</sub> | `https://api.infercom.ai/v1` |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://pollinations.ai)</sub> | `https://gen.pollinations.ai/v1` |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://vaaya.ai/free-llm-api)</sub> | `https://vaaya.ai/api/llm/v1` |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://inferbase.ai)</sub> | `https://api.inferbase.ai/v1` |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://www.liquid.ai/api)</sub> | `https://api.liquid.ai/openai/v1` |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://docs.vlm.run/gateway/rate-limits)</sub> | `https://gateway.vlm.run/v1/openai` |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://aihorde.net)</sub> | `https://oai.aihorde.net/v1` |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://clod.io)</sub> | `https://api.clod.io/v1` |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://flopmesh.com/broker)</sub> | `https://api.flopmesh.com/v1` |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://inola.ai/)</sub> | `https://api.inola.ai/v1` |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://nexroute.run/)</sub> | `https://nexroute.run/v1` |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://www.orcarouter.ai/)</sub> | `https://api.orcarouter.ai/v1` |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://plugsky.com/)</sub> | `https://api.plugsky.com/v1` |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://antirefusal.com/en/)</sub> | `https://api.antirefusal.com/v1` |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://arka.builditomi.com/)</sub> | `https://api.builditomi.com/v1` |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://dl.new/)</sub> | `https://api.dl.new/v1` |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://api.tensornet.app/)</sub> | `https://api.tensornet.app/v1` |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 无需绑卡 · [🔑&nbsp;密钥](https://platform.trueopen.ai/)</sub> | `https://llm.trueopen.ai/v1` |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://aihubmix.com)</sub> | `https://aihubmix.com/v1` |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://getheli.ru/)</sub> | `https://getheli.ru/v1` |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://docs.meganova.ai/tiers)</sub> | `https://api.meganova.ai/v1` |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://notebooks.amd.com/tokenlab)</sub> | `https://api.tokenlab.amd.com/v1` |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://uncensoredlabs.dev/)</sub> | `https://uncensoredlabs.dev/v1` |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://docs.adaptionlabs.ai/inference-stacks/models/)</sub> | `https://api.prod.adaptionlabs.ai/api/v1` |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://opencsg.com/)</sub> | `https://opencsg.com/aigateway/v1` |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://docs.voyageai.com/docs/pricing)</sub> | `https://api.voyageai.com/v1` |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://hackrouter.ai/)</sub> | `https://api.hackrouter.ai/v1` |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://llmtr.com/en/terms)</sub> | `https://llmtr.com/v1` |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://inpherio.co.uk/)</sub> | `https://inpherio.co.uk/v1` |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://poixe.com/)</sub> | `https://api.poixe.com/v1` |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://routeway.ai/)</sub> | `https://api.routeway.ai/v1` |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://aethercomputee.com/)</sub> | `https://api.aethercomputee.com/v1` |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://architect.co/inference/)</sub> | `https://router.inference.ai.exchange/v1` |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://bazaarlink.ai/free)</sub> | `https://api.bazaarlink.ai/v1` |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://llm.kiwi/pricing)</sub> | `https://api.llm.kiwi/v1` |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://platform.publicai.co/docs)</sub> | `https://api.publicai.co/v1` |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://docs.sea-lion.ai/guides/inferencing/api)</sub> | `https://api.sea-lion.ai/v1` |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://agnes-ai.com)</sub> | `https://apihub.agnes-ai.com/v1` |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://inference.dahl.global/)</sub> | `https://inference.dahl.global/v1` |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://kiosapi.id/pricing)</sub> | `https://api.kiosapi.id/v1` |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://opentyphoon.ai)</sub> | `https://api.opentyphoon.ai/v1` |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://tokenharbor.ai)</sub> | `https://tokenharbor.ai/v1` |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://www.coze.com/)</sub> | `https://api.coze.com/v1` |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview)</sub> | <sub>仅原生 API — [接入说明](https://free-llm.com/provider/vertex-ai-express)</sub> |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://simplellm.eu/docs/)</sub> | `https://api.simplellm.eu/v1` |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://tokenrouter.com/models)</sub> | `https://api.tokenrouter.com/v1` |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://www.hpc-ai.com/model-apis)</sub> | `https://api.hpc-ai.com/inference/v1` |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://kado.so/)</sub> | `https://api.kado.so/v1` |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://raon.krafton.ai/en/)</sub> | `https://raon-api.krafton.ai/v1` |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://docs.exaone.ai/en)</sub> | `https://api.exaone.ai/v1` |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://docs.mixlayer.com/credits-and-limits)</sub> | `https://models.mixlayer.ai/v1` |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://zro.moonmath.ai)</sub> | `https://zro.moonmath.ai/v1` |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://docs.bytez.com/model-api/docs/billing)</sub> | `https://api.bytez.com/models/v2/openai/v1` |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ 邮箱注册 · [🔑&nbsp;密钥](https://replicate.com/)</sub> | <sub>仅原生 API — [接入说明](https://free-llm.com/provider/replicate)</sub> |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://regolo.ai)</sub> | `https://api.regolo.ai/v1` |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://developer.amd.com.cn/radeon/tokenfactory)</sub> | `https://developer.amd.com.cn/radeon/api/v1` |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://www.sensenova.cn/token-plan)</sub> | `https://token.sensenova.cn/v1` |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://gonkabroker.com)</sub> | `https://proxy.gonkabroker.com/v1` |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://www.volcengine.com/product/ark)</sub> | `https://ark.cn-beijing.volces.com/api/v3` |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://maas.antdigital.com/)</sub> | `https://maas-api.antdigital.com/v1` |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://moark.com/docs/FAQ)</sub> | `https://api.moark.com/v1` |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://www.sarvam.ai/api-pricing)</sub> | `https://api.sarvam.ai/v1` |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://www.xfyun.cn/doc/spark/HTTP调用文档.html)</sub> | `https://spark-api-open.xf-yun.com/v1` |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 手机验证 · [🔑&nbsp;密钥](https://munito.ai)</sub> | `https://api.munito.ai/inference/v1` |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 需绑卡 · [🔑&nbsp;密钥](https://axforge.ai/)</sub> | `https://api.axforge.ai/v1` |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 需绑卡 · [🔑&nbsp;密钥](https://docs.sailresearch.com/pricing)</sub> | `https://api.sailresearch.com/v1` |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 需绑卡 · [🔑&nbsp;密钥](https://www.ibm.com/products/watsonx-ai/pricing)</sub> | <sub>仅原生 API — [接入说明](https://free-llm.com/provider/ibm-watsonx)</sub> |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 需绑卡 · [🔑&nbsp;密钥](https://www.aionlabs.ai/pricing/)</sub> | `https://api.aionlabs.ai/v1` |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 需绑卡 · [🔑&nbsp;密钥](https://portal.nousresearch.com)</sub> | `https://inference-api.nousresearch.com/v1` |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 需绑卡 · [🔑&nbsp;密钥](https://platform.reflection.ai/)</sub> | `https://api.reflection.ai/openai/v1` |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 需绑卡 · [🔑&nbsp;密钥](https://www.tencentcloud.com/act/pro/tokenhub)</sub> | `https://tokenhub-intl.tencentcloudmaas.com/v1` |
<!--TABLE:QUICKREF:END-->

---

## 我们如何保证准确

- **只认官方来源。** 每一项上线前，都会在提供商自己的价格页、文档或公开的 `/v1/models` 列表上核实免费额度。第三方列表和博客文章不算数。
- **每晚重建。** 本 README 中的表格、[免费额度变更日志](FREE-TIER-CHANGELOG.md)和 Router 的目录快照每天都根据 free-llm.com 数据库重新生成。手动修改表格会被覆盖，更正要改数据本身。
- **不会悄悄消失。** 当某个模型或提供商不再免费时，会被标记并连同日期记录在[更新日志](https://free-llm.com/changelog)（[RSS](https://free-llm.com/changelog-feed)）中，而不是直接删除。
- **读者让它保持诚实。** 许多变更来自注意到免费额度结束的用户。如果你发现了，请附上官方页面链接[提交更正](https://github.com/nejib1/Free-LLM/issues/new/choose)，或使用提供商页面上的报告按钮。
- **不收录密钥池。** 转售或共享其他公司模型访问权的服务（"免费 Claude/GPT 密钥"）一律不收录。
- **只用官方接口和你自己的免费 Key。** 不收录逆向的网页版接口，不伪装其他工具来蹭免费额度，也没有“Star 才能解锁”。每个模型都写明了要发送的准确 API ID。

---

## 常见问题

<details>
<summary><strong>这些 API 真的免费吗？</strong></summary>

是的，但有限制。这里的"免费"指不付费也能真正调用 API：有速率限制的免费层、可续期额度，或注册赠送的一次性额度。没有一个是无限的，每个提供商的限制都已列出。只有 Ollama 等本地工具才是真正无限的，因为它们运行在你自己的硬件上。
</details>

<details>
<summary><strong>需要信用卡吗？</strong></summary>

大多数提供商都不需要。每一项都标注了 🟢 无需绑卡、✉️ 邮箱注册、📱 手机验证或 💳 需绑卡。有时即使不扣费，也需要绑卡才能开通免费额度，这类提供商都有明确标注。
</details>

<details>
<summary><strong>应该从哪个开始？</strong></summary>

对大多数人来说：[Google AI Studio](https://free-llm.com/provider/google-ai-studio)（Gemini、长上下文、图像）、[Groq](https://free-llm.com/provider/groq-cloud)（速度）和 [OpenRouter](https://free-llm.com/provider/openrouter)（一个密钥用众多免费模型）。三者都无需绑卡。其他需求请看[从这里开始](#-从这里开始当前最佳免费选择)。
</details>

<details>
<summary><strong>免费额度可以用于生产环境或商业用途吗？</strong></summary>

取决于提供商。有些免费层明确仅限评估或非商业用途（例如 Cohere 的试用密钥），部分网关上的免费模型可能会用你的提示词做训练。在此基础上开发前请阅读提供商条款，并准备好备选方案：免费额度可能随时变更。
</details>

<details>
<summary><strong>我的提示词是私密的吗？</strong></summary>

不一定。部分免费模型（尤其是聚合平台上的）可能会记录输入或用于训练。请查看提供商的数据政策，不要向免费接口发送机密或个人数据；重视隐私时请使用本地模型。
</details>

<details>
<summary><strong>达到上限会怎样？</strong></summary>

API 会返回 HTTP `429 Too Many Requests`，直到时间窗口重置（按分钟、按天或按月，因提供商而异）。使用退避重试、切换到提供同一模型的其他提供商，或使用 [Free-LLM Router](#-free-llm-router把许多小额免费套餐合成一个大的)，都能让服务继续运行。
</details>

<details>
<summary><strong>有机器可读的版本吗？</strong></summary>

有：[free-llm.com/catalog.json](https://free-llm.com/catalog.json) 列出了所有免费提供商和模型，包含 Base URL 和限制。Router 使用的就是它，你也可以用。
</details>

---

## 指南

[free-llm.com/guides](https://free-llm.com/guides/) 上的深度指南（英文），使用同一份数据保持更新：

| 入门 | 编程 | 进阶 |
|:---|:---|:---|
| [2027 年最佳免费 LLM API](https://free-llm.com/guides/best-free-llm-apis-2027) | [免费使用 Claude Code](https://free-llm.com/guides/claude-code-free) | [永不触发限流：回退链](https://free-llm.com/guides/free-llm-fallback-system) |
| [免费 LLM API 终极指南](https://free-llm.com/guides/ultimate-free-llm-api-guide) | [最适合编程的免费 LLM](https://free-llm.com/guides/best-free-llm-for-coding) | [免费 LLM API 限流对比](https://free-llm.com/guides/free-llm-api-rate-limits) |
| [免费 Gemini API 密钥：限额与设置](https://free-llm.com/guides/free-gemini-api-key-setup) | [通过 API 免费使用 DeepSeek](https://free-llm.com/guides/free-deepseek-api) | [免费视觉 LLM API](https://free-llm.com/guides/free-vision-llm-apis) |
| [Gemini 与 ChatGPT 免费层对比](https://free-llm.com/guides/gemini-vs-chatgpt-free) | [如何使用 OpenRouter](https://free-llm.com/guides/how-to-use-openrouter) | [OpenRouter 替代方案](https://free-llm.com/guides/openrouter-alternatives) |
| [2026 年最佳免费 LLM API](https://free-llm.com/guides/best-free-llm-apis-2026) | [免费 Embedding API](https://free-llm.com/guides/free-embeddings-api) | [用 Ollama 运行本地 LLM](https://free-llm.com/guides/local-llm-ollama-guide) |

📰 月度报告：[2026 年 12 月的变化](https://free-llm.com/guides/free-llm-apis-december-2026-what-changed) · [2026 年 11 月](https://free-llm.com/guides/free-llm-apis-november-2026-what-changed) · [2026 年度回顾](https://free-llm.com/guides/free-llm-apis-2026-year-in-review)

---

## 代码示例

[`code-examples/`](code-examples/) 为每个提供商准备了一个文件夹，内含 `python.py`、`javascript.js`、`curl.sh` 和列出免费模型的 README；填入密钥即可运行。

**按编程助手：** [Claude Code](code-examples/claude-code.md) · [Cursor](code-examples/cursor.md) · [Codex CLI](code-examples/codex.md) · [OpenCode](code-examples/opencode.md)

**按框架：** [LangChain](code-examples/frameworks/langchain-python.md) · [LangChain.js](code-examples/frameworks/langchain-js.md) · [LlamaIndex](code-examples/frameworks/llamaindex.md) · [CrewAI](code-examples/frameworks/crewai.md) · [Pydantic AI](code-examples/frameworks/pydantic-ai.md) · [OpenAI Agents SDK](code-examples/frameworks/openai-agents-sdk.md) · [Vercel AI SDK](code-examples/frameworks/vercel-ai-sdk.md) · [LiteLLM](code-examples/frameworks/litellm.md) · [Agno](code-examples/frameworks/agno.md) · [smolagents](code-examples/frameworks/smolagents.md) · [DSPy](code-examples/frameworks/dspy.md) · [Google ADK](code-examples/frameworks/google-adk.md) · [n8n](code-examples/frameworks/n8n.md) · [Dify](code-examples/frameworks/dify.md) · [Open WebUI](code-examples/frameworks/open-webui.md)（英文）

<!--CODEEX:PROVIDERS:START-->
**按提供商分类（94 个）：** [Adaption](code-examples/adaption-labs) · [AetherComputee](code-examples/aethercomputee) · [Agnes AI](code-examples/agnes-ai) · [AI Horde (OpenAI-compatible front)](code-examples/ai-horde) · [AIHubMix (free models)](code-examples/aihubmix) · [Aion Labs](code-examples/aion-labs) · [AMD Radeon Cloud (Token Factory)](code-examples/amd-radeon-cloud-china) · [AMD Token Lab](code-examples/amd-token-lab) · [Ant Digital DTMaaS](code-examples/ant-digital-dtmaas) · [Anti-Refusal](code-examples/anti-refusal) · [Architect Inference](code-examples/architect-inference) · [Arka (BuildItOmi)](code-examples/arka-builditomi) · [AxForge](code-examples/axforge) · [Baichuan AI](code-examples/baichuan) · [Baseten](code-examples/baseten) · [BazaarLink](code-examples/bazaarlink) · [BF16](code-examples/bf16) · [Bytez](code-examples/bytez) · [Cerebras](code-examples/cerebras) · [CLoD](code-examples/clod) · [Cloudflare Workers AI](code-examples/cloudflare-workers-ai) · [Cohere](code-examples/cohere) · [Coze](code-examples/coze) · [Dahl Inference](code-examples/dahl-inference) · [dl.new](code-examples/dl-new) · [EdgeOne Makers Models](code-examples/edgeone-makers) · [Fireworks AI](code-examples/fireworks-ai) · [FLOPMesh](code-examples/flopmesh) · [FreeInference](code-examples/freeinference) · [Gonka Broker](code-examples/gonka-broker) · [Google AI Studio](code-examples/google-ai-studio) · [Google Vertex AI express mode (Gemini Enterprise Agent Platform)](code-examples/vertex-ai-express) · [Groq](code-examples/groq-cloud) · [Hackrouter](code-examples/hackrouter) · [Heli](code-examples/heli) · [HPC-AI Model APIs](code-examples/hpc-ai) · [IBM watsonx.ai (Lite plan)](code-examples/ibm-watsonx) · [iFlytek Spark Lite](code-examples/iflytek-spark) · [Inferbase](code-examples/inferbase) · [Infercom](code-examples/infercom) · [Inola](code-examples/inola) · [Inpherio](code-examples/inpherio) · [Jina AI (Embeddings / Reader API)](code-examples/jina-ai) · [Kado](code-examples/kado) · [Kilo AI Gateway](code-examples/kilo-gateway) · [Kiosapi.id](code-examples/kiosapi) · [KRAFTON Raon](code-examples/krafton-raon) · [LG EXAONE](code-examples/lg-exaone) · [Liquid AI](code-examples/liquid-ai) · [LLM.kiwi](code-examples/llm-kiwi) · [LLMTR](code-examples/llmtr) · [MegaNova AI](code-examples/meganova) · [Mixlayer](code-examples/mixlayer) · [Moark (Gitee AI)](code-examples/moark) · [ModelScope](code-examples/modelscope) · [Munito AI](code-examples/munito-ai) · [NexRoute](code-examples/nexroute) · [Nous Portal](code-examples/nous-portal) · [NVIDIA NIM](code-examples/nvidia-nim) · [OpenRouter](code-examples/openrouter) · [OpenTyphoon (Typhoon API)](code-examples/opentyphoon) · [OrcaRouter](code-examples/orcarouter) · [OVH AI Endpoints](code-examples/ovh-ai) · [Plugsky](code-examples/plugsky) · [Poixe AI](code-examples/poixe-aipoixe-ai) · [Pollinations.ai](code-examples/pollinations-ai) · [Public AI](code-examples/public-ai) · [Qwen (Alibaba)](code-examples/qwen-alibaba) · [Reflection AI](code-examples/reflection-ai) · [Regolo.ai](code-examples/regolo-ai) · [Replicate](code-examples/replicate) · [Requesty](code-examples/requesty) · [Routeway](code-examples/routeway) · [Sail Research](code-examples/sail-research) · [Sarvam AI](code-examples/sarvam-ai) · [Scaleway Generative APIs](code-examples/scaleway) · [SEA-LION API](code-examples/sea-lion) · [SenseNova (SenseTime)](code-examples/sensenova) · [SiliconFlow](code-examples/siliconflow) · [SimpleLLM](code-examples/simplellm) · [Tencent Cloud TokenHub](code-examples/tencent-tokenhub) · [TensorNet App](code-examples/tensornet-app) · [Token Harbor](code-examples/token-harbor) · [TokenRouter](code-examples/tokenrouter) · [TrueOpen](code-examples/trueopen) · [UncensoredLabs](code-examples/uncensoredlabs) · [Vaaya](code-examples/vaaya) · [Vercel AI Gateway](code-examples/vercel-ai-gateway) · [VLM Run Gateway](code-examples/vlm-run) · [Volcengine Ark (ByteDance Doubao)](code-examples/volcengine-ark) · [Voyage AI (embeddings & rerankers)](code-examples/voyage-ai) · [Z.AI (GLM)](code-examples/z-ai) · [Zhipu BigModel (China)](code-examples/zhipu-bigmodel) · [Zro (MoonMath)](code-examples/zro)
<!--CODEEX:PROVIDERS:END-->

**本地 / 自托管：** [BentoML](code-examples/bentoml) · [GPT4All](code-examples/gpt4all) · [Jan.ai](code-examples/jan-ai) · [KoboldCpp](code-examples/koboldcpp) · [llama.cpp](code-examples/llama-cpp) · [llamafile](code-examples/llamafile) · [LM Studio](code-examples/lm-studio) · [Ollama](code-examples/ollama) · [Text Gen WebUI](code-examples/text-generation-webui)

<details>
<summary><strong>仓库结构</strong></summary>

```
Free-LLM/
├── README.md                  ← English
├── README.zh-CN.md            ← 简体中文（当前）
├── README.zh-TW.md            ← 繁體中文
├── README.ja.md               ← 日本語
├── README.ko.md               ← 한국어
├── FREE-TIER-CHANGELOG.md     ← 按日期记录每次免费额度的开始与结束
├── code-examples/             ← 可直接运行的代码，按提供商和编程工具分类
├── data/providers.json        ← 完整数据集 JSON（MIT），每晚重建
├── skills/free-llm-apis/      ← 给 Claude 等智能体的 Agent Skill
├── apps/                      ← 10 个免费 AI 应用，每个一个短文件
├── STATUS.md                  ← 每个服务商的每日实测结果
├── router/                    ← Free-LLM Router（源码、测试、文档）
├── package.json · Dockerfile  ← 安装或运行 Router
├── CHANGELOG.md               ← Router 版本说明
├── CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md · SUPPORT.md
└── LICENSE                    ← MIT
```
</details>

---

## 🤖 给 AI 智能体和应用：Agent Skill 与 JSON 数据源

**Agent Skill。** [`skills/free-llm-apis/SKILL.md`](skills/free-llm-apis/SKILL.md) 让 Claude Code、Claude Desktop 等支持 Skill 的智能体学会挑选免费提供商：Base URL、限额、注册要求和模型 ID 一应俱全。它每晚由与本页相同的数据重新生成，智能体不会再推荐已经失效的免费额度。

```bash
mkdir -p ~/.claude/skills/free-llm-apis
curl -fsSL https://raw.githubusercontent.com/nejib1/Free-LLM/main/skills/free-llm-apis/SKILL.md -o ~/.claude/skills/free-llm-apis/SKILL.md
```

**JSON 数据源。** 全部提供商与免费模型（`base_url`、限额、注册要求、模型 ID），MIT 许可：

| 来源 | 地址 |
|:---|:---|
| 实时 | `https://free-llm.com/catalog.json` |
| CDN（每日更新） | `https://cdn.jsdelivr.net/gh/nejib1/Free-LLM@main/data/providers.json` |
| **中国大陆镜像（无需 VPN）** | `https://cdn.jsdmirror.com/gh/nejib1/Free-LLM@main/data/providers.json` |

---

## 参与贡献

最有价值的贡献是更正：免费额度的变化速度，任何人都无法独自跟上。

1. **发现错误或过时信息？** 附上提供商官方页面链接，[提交数据更正](https://github.com/nejib1/Free-LLM/issues/new/choose)。直接在 PR 中修改表格也可以：表格每晚重建，我们会把内容更新到数据库，并把你列为共同作者。
2. **缺少某个提供商？** 使用[提交表单](https://free-llm.com/submit)或 "Add a provider" issue 表单。欢迎服务商提交自己的服务，只需说明身份。
3. **有我们尚未覆盖的工具配置？** 欢迎向 [`code-examples/`](code-examples/) 和 Router 提交 PR，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

**收录标准：** 真实的免费 API 访问（免费层、可续期额度或明确标注的试用额度），公开可用（无候补名单或封闭测试），由提供商自己运营（不收录转售或共享的密钥），并经官方页面核实。

---

## 🙌 贡献者

<!--CONTRIBUTORS:START-->
我们采用的每一份贡献都会署名：你的名字会出现在这里和 [CONTRIBUTORS.md](CONTRIBUTORS.md) 中，在提交中作为共同作者（因此会出现在 GitHub 的 Contributors 列表里），并在 issue 中收到感谢。数据更正和代码同样重要。

<table>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/octo-patch"><img src="https://avatars.githubusercontent.com/u/266937838?v=4&s=80" width="64" height="64" alt="octo-patch"><br><sub><b>octo-patch</b></sub></a><br><sub title="MiniMax-M3.1-Flash in auto:reasoning routes, with a regression test, MiniMax M4 recognized as an always-thinking model">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/40">#40</a> <a href="https://github.com/nejib1/Free-LLM/issues/68">#68</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/tridev-tej"><img src="https://avatars.githubusercontent.com/u/188414140?v=4&s=80" width="64" height="64" alt="tridev-tej"><br><sub><b>tridev-tej</b></sub></a><br><sub title="--json output for status, models and providers, with a CLI test">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/43">#43</a> <a href="https://github.com/nejib1/Free-LLM/issues/45">#45</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/astocero-stack"><img src="https://avatars.githubusercontent.com/u/300149493?v=4&s=80" width="64" height="64" alt="astocero-stack"><br><sub><b>astocero-stack</b></sub></a><br><sub title="OpenCode setup guide">📖 文档</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alfa-reza"><img src="https://avatars.githubusercontent.com/u/239479281?v=4&s=80" width="64" height="64" alt="alfa-reza"><br><sub><b>alfa-reza</b></sub></a><br><sub title="Vercel AI Gateway, Kilo AI Gateway, Routeway, Api.Airforce, LLM7.io models">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/9">#9</a> <a href="https://github.com/nejib1/Free-LLM/issues/10">#10</a> <a href="https://github.com/nejib1/Free-LLM/issues/11">#11</a> <a href="https://github.com/nejib1/Free-LLM/issues/12">#12</a> <a href="https://github.com/nejib1/Free-LLM/issues/15">#15</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alexstalkingking-ai"><img src="https://avatars.githubusercontent.com/u/294624862?v=4&s=80" width="64" height="64" alt="alexstalkingking-ai"><br><sub><b>alexstalkingking-ai</b></sub></a><br><sub title="First OpenCode guide proposal">📖 文档 <a href="https://github.com/nejib1/Free-LLM/issues/7">#7</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DecayingSec"><img src="https://avatars.githubusercontent.com/u/56653747?v=4&s=80" width="64" height="64" alt="DecayingSec"><br><sub><b>DecayingSec</b></sub></a><br><sub title="Nous Portal asks for a payment method">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/APT37"><img src="https://avatars.githubusercontent.com/u/175374158?v=4&s=80" width="64" height="64" alt="APT37"><br><sub><b>APT37</b></sub></a><br><sub title="Screenshots that settled the Nous Portal card question">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/yummy342"><img src="https://avatars.githubusercontent.com/u/287117562?v=4&s=80" width="64" height="64" alt="yummy342"><br><sub><b>yummy342</b></sub></a><br><sub title="FreeModel">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/20">#20</a> <a href="https://github.com/nejib1/Free-LLM/issues/21">#21</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/autoimago"><img src="https://avatars.githubusercontent.com/u/231848405?v=4&s=80" width="64" height="64" alt="autoimago"><br><sub><b>autoimago</b></sub></a><br><sub title="Dahl Inference details">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/23">#23</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/K-3-LT"><img src="https://avatars.githubusercontent.com/u/76082878?v=4&s=80" width="64" height="64" alt="K-3-LT"><br><sub><b>K-3-LT</b></sub></a><br><sub title="IteraCompute promotion terms and end date">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/26">#26</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vvvvking"><img src="https://avatars.githubusercontent.com/u/270492221?v=4&s=80" width="64" height="64" alt="vvvvking"><br><sub><b>vvvvking</b></sub></a><br><sub title="NovAI permanent free tier and models">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/28">#28</a> <a href="https://github.com/nejib1/Free-LLM/issues/32">#32</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/abdeshahi"><img src="https://avatars.githubusercontent.com/u/300836033?v=4&s=80" width="64" height="64" alt="abdeshahi"><br><sub><b>abdeshahi</b></sub></a><br><sub title="Claude Code guide: Anthropic format, ANTHROPIC_MODEL, proxy setup">📖 文档 <a href="https://github.com/nejib1/Free-LLM/issues/29">#29</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/noraj"><img src="https://avatars.githubusercontent.com/u/16578570?v=4&s=80" width="64" height="64" alt="noraj"><br><sub><b>noraj</b></sub></a><br><sub title="Hetzner Inference sign-up requirements">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/30">#30</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/waylake"><img src="https://avatars.githubusercontent.com/u/101973534?v=4&s=80" width="64" height="64" alt="waylake"><br><sub><b>waylake</b></sub></a><br><sub title="Inferaft">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/33">#33</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/Volko61"><img src="https://avatars.githubusercontent.com/u/147256076?v=4&s=80" width="64" height="64" alt="Volko61"><br><sub><b>Volko61</b></sub></a><br><sub title="cheapllm.shop details">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/34">#34</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/itzosama"><img src="https://avatars.githubusercontent.com/u/55598032?v=4&s=80" width="64" height="64" alt="itzosama"><br><sub><b>itzosama</b></sub></a><br><sub title="Ollama Cloud Beam no longer free">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/35">#35</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/CarpeNecopinum"><img src="https://avatars.githubusercontent.com/u/2080713?v=4&s=80" width="64" height="64" alt="CarpeNecopinum"><br><sub><b>CarpeNecopinum</b></sub></a><br><sub title="Mistral API no longer free">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/37">#37</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JoursBleu"><img src="https://avatars.githubusercontent.com/u/22388449?v=4&s=80" width="64" height="64" alt="JoursBleu"><br><sub><b>JoursBleu</b></sub></a><br><sub title="AMD Radeon Cloud Token Factory">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/38">#38</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DoSpamu"><img src="https://avatars.githubusercontent.com/u/63198180?v=4&s=80" width="64" height="64" alt="DoSpamu"><br><sub><b>DoSpamu</b></sub></a><br><sub title="Added AMD Token Lab">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/47">#47</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/pvnpll"><img src="https://avatars.githubusercontent.com/u/279043762?v=4&s=80" width="64" height="64" alt="pvnpll"><br><sub><b>pvnpll</b></sub></a><br><sub title="SSH tunnel tip in doctor, status and dashboard, Corrected AxForge">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/46">#46</a> <a href="https://github.com/nejib1/Free-LLM/issues/50">#50</a> <a href="https://github.com/nejib1/Free-LLM/issues/67">#67</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/weare-linkrra"><img src="https://avatars.githubusercontent.com/u/355012752?v=4&s=80" width="64" height="64" alt="weare-linkrra"><br><sub><b>weare-linkrra</b></sub></a><br><sub title="Synap free tier check">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/49">#49</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/xenxenxen00"><img src="https://avatars.githubusercontent.com/u/279291135?v=4&s=80" width="64" height="64" alt="xenxenxen00"><br><sub><b>xenxenxen00</b></sub></a><br><sub title="Added UncensoredLabs, Corrected UncensoredLabs">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/58">#58</a> <a href="https://github.com/nejib1/Free-LLM/issues/95">#95</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/nontheking"><img src="https://avatars.githubusercontent.com/u/192228825?v=4&s=80" width="64" height="64" alt="nontheking"><br><sub><b>nontheking</b></sub></a><br><sub title="Corrected AMD Radeon Cloud (Token Factory), Corrected Regolo.ai">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/59">#59</a> <a href="https://github.com/nejib1/Free-LLM/issues/65">#65</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vaishnavsm"><img src="https://avatars.githubusercontent.com/u/22424769?v=4&s=80" width="64" height="64" alt="vaishnavsm"><br><sub><b>vaishnavsm</b></sub></a><br><sub title="Added Kado via free-llm.com">🔍 数据</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Pazaak"><img src="https://avatars.githubusercontent.com/u/12625721?v=4&s=80" width="64" height="64" alt="Pazaak"><br><sub><b>Pazaak</b></sub></a><br><sub title="router: retired Cloudflare models and long requests (#55), model ratings and name spellings (#101)">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/55">#55</a> <a href="https://github.com/nejib1/Free-LLM/issues/101">#101</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alichherawalla"><img src="https://avatars.githubusercontent.com/u/4958010?v=4&s=80" width="64" height="64" alt="alichherawalla"><br><sub><b>alichherawalla</b></sub></a><br><sub title="Off Grid AI Desktop in the local tools table">📖 文档 <a href="https://github.com/nejib1/Free-LLM/issues/51">#51</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/ruspea"><img src="https://avatars.githubusercontent.com/u/10578506?v=4&s=80" width="64" height="64" alt="ruspea"><br><sub><b>ruspea</b></sub></a><br><sub title="Added Inpherio, Corrected Inpherio">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/63">#63</a> <a href="https://github.com/nejib1/Free-LLM/issues/70">#70</a> <a href="https://github.com/nejib1/Free-LLM/issues/82">#82</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yash24575"><img src="https://avatars.githubusercontent.com/u/294737716?v=4&s=80" width="64" height="64" alt="yash24575"><br><sub><b>yash24575</b></sub></a><br><sub title="Added AetherComputee">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/ApoorvKhanna"><img src="https://avatars.githubusercontent.com/u/2233559?v=4&s=80" width="64" height="64" alt="ApoorvKhanna"><br><sub><b>ApoorvKhanna</b></sub></a><br><sub title="Added Vaaya, Corrected Vaaya">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/69">#69</a> <a href="https://github.com/nejib1/Free-LLM/issues/84">#84</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/mihail-gribov"><img src="https://avatars.githubusercontent.com/u/133921329?v=4&s=80" width="64" height="64" alt="mihail-gribov"><br><sub><b>mihail-gribov</b></sub></a><br><sub title="Added Inola, Corrected Inola">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/73">#73</a> <a href="https://github.com/nejib1/Free-LLM/issues/77">#77</a> <a href="https://github.com/nejib1/Free-LLM/issues/106">#106</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Grexlabs"><img src="https://avatars.githubusercontent.com/u/250652374?v=4&s=80" width="64" height="64" alt="Grexlabs"><br><sub><b>Grexlabs</b></sub></a><br><sub title="Added GrexLabs">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/76">#76</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Ngnhatnam4"><img src="https://avatars.githubusercontent.com/u/147258397?v=4&s=80" width="64" height="64" alt="Ngnhatnam4"><br><sub><b>Ngnhatnam4</b></sub></a><br><sub title="Updated Google AI Studio via free-llm.com">🔍 数据</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/raullenchai"><img src="https://avatars.githubusercontent.com/u/989846?v=4&s=80" width="64" height="64" alt="raullenchai"><br><sub><b>raullenchai</b></sub></a><br><sub title="Rapid-MLX in the local tools table">📖 文档 <a href="https://github.com/nejib1/Free-LLM/issues/83">#83</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/josecartro"><img src="https://avatars.githubusercontent.com/u/8457175?v=4&s=80" width="64" height="64" alt="josecartro"><br><sub><b>josecartro</b></sub></a><br><sub title="Corrected AxForge">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/66">#66</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/KhadaZane"><img src="https://avatars.githubusercontent.com/u/105927427?v=4&s=80" width="64" height="64" alt="KhadaZane"><br><sub><b>KhadaZane</b></sub></a><br><sub title="Corrected OrcaRouter">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/79">#79</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/johannoriel"><img src="https://avatars.githubusercontent.com/u/170939618?v=4&s=80" width="64" height="64" alt="johannoriel"><br><sub><b>johannoriel</b></sub></a><br><sub title="Found that install.sh was refused for curl">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/81">#81</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/laizhi066-cloud"><img src="https://avatars.githubusercontent.com/u/272087269?v=4&s=80" width="64" height="64" alt="laizhi066-cloud"><br><sub><b>laizhi066-cloud</b></sub></a><br><sub title="Added Ant Digital DTMaaS">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/86">#86</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/sinameraji"><img src="https://avatars.githubusercontent.com/u/6380359?v=4&s=80" width="64" height="64" alt="sinameraji"><br><sub><b>sinameraji</b></sub></a><br><sub title="Added dl.new">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/87">#87</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/jamg26"><img src="https://avatars.githubusercontent.com/u/44177731?v=4&s=80" width="64" height="64" alt="jamg26"><br><sub><b>jamg26</b></sub></a><br><sub title="Added OakLM, Corrected OakLM, fixed the OakLM code examples (#102)">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/89">#89</a> <a href="https://github.com/nejib1/Free-LLM/issues/99">#99</a> <a href="https://github.com/nejib1/Free-LLM/issues/102">#102</a> <a href="https://github.com/nejib1/Free-LLM/issues/107">#107</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/joachimber"><img src="https://avatars.githubusercontent.com/u/243000241?v=4&s=80" width="64" height="64" alt="joachimber"><br><sub><b>joachimber</b></sub></a><br><sub title="Added FLOPMesh">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/92">#92</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/frederik-maker"><img src="https://avatars.githubusercontent.com/u/234253016?v=4&s=80" width="64" height="64" alt="frederik-maker"><br><sub><b>frederik-maker</b></sub></a><br><sub title="Added TensorNet App">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/93">#93</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yanstd888"><img src="https://avatars.githubusercontent.com/u/259196357?v=4&s=80" width="64" height="64" alt="yanstd888"><br><sub><b>yanstd888</b></sub></a><br><sub title="Added SuperToken, Corrected SuperToken">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/94">#94</a> <a href="https://github.com/nejib1/Free-LLM/issues/104">#104</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/builditomi-founder"><img src="https://avatars.githubusercontent.com/u/361274742?v=4&s=80" width="64" height="64" alt="builditomi-founder"><br><sub><b>builditomi-founder</b></sub></a><br><sub title="Added Arka (BuildItOmi), Corrected Arka (BuildItOmi)">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/96">#96</a> <a href="https://github.com/nejib1/Free-LLM/issues/105">#105</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JaredStivala"><img src="https://avatars.githubusercontent.com/u/155894074?v=4&s=80" width="64" height="64" alt="JaredStivala"><br><sub><b>JaredStivala</b></sub></a><br><sub title="Added DropRouter">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/97">#97</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/geoff-jiang"><img src="https://avatars.githubusercontent.com/u/133423015?v=4&s=80" width="64" height="64" alt="geoff-jiang"><br><sub><b>geoff-jiang</b></sub></a><br><sub title="Router tests run on every pull request">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/91">#91</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/AntiRefusalAPI"><img src="https://avatars.githubusercontent.com/u/370373721?v=4&s=80" width="64" height="64" alt="AntiRefusalAPI"><br><sub><b>AntiRefusalAPI</b></sub></a><br><sub title="Added Anti-Refusal">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/100">#100</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/borroza"><img src="https://avatars.githubusercontent.com/u/75642601?v=4&s=80" width="64" height="64" alt="borroza"><br><sub><b>borroza</b></sub></a><br><sub title="Added NexRoute">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/103">#103</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/slammingprogramming"><img src="https://avatars.githubusercontent.com/u/137578700?v=4&s=80" width="64" height="64" alt="slammingprogramming"><br><sub><b>slammingprogramming</b></sub></a><br><sub title="AetherComputee sign-in report">🐛 报告 <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/deepa-wagent"><img src="https://avatars.githubusercontent.com/u/350852977?v=4&s=80" width="64" height="64" alt="deepa-wagent"><br><sub><b>deepa-wagent</b></sub></a><br><sub title="Added AI API">🔍 数据 <a href="https://github.com/nejib1/Free-LLM/issues/108">#108</a></sub></td></tr>
</table>

**想让你的名字出现在这里？** 报告一个变化了的免费额度、添加提供商、改进指南，或在 Router 中认领一个 [`good first issue`](https://github.com/nejib1/Free-LLM/labels/good%20first%20issue)。
<!--CONTRIBUTORS:END-->

---

## 链接与支持

- 🌐 [free-llm.com](https://free-llm.com) · 🧠 [免费模型](https://free-llm.com/models) · 🆚 [对比](https://free-llm.com/compare) · 📚 [指南](https://free-llm.com/guides/) · 📰 [更新日志](https://free-llm.com/changelog)（[RSS](https://free-llm.com/changelog-feed)）
- 🧩 [JSON 目录](https://free-llm.com/catalog.json) · ⚡ [Router](https://free-llm.com/router) · ➕ [提交提供商](https://free-llm.com/submit) · 🏆 [名人堂](https://free-llm.com/hall-of-fame)
- 💬 问题与想法：[GitHub Discussions](https://github.com/nejib1/Free-LLM/discussions) · 🐛 问题与更正：[issues](https://github.com/nejib1/Free-LLM/issues/new/choose)（[用哪个表单？](SUPPORT.md)） · 🔒 安全问题：[SECURITY.md](SECURITY.md) · 🤝 [行为准则](CODE_OF_CONDUCT.md)
- 🤝 赞助本项目：[了解方式](https://free-llm.com/advertise)。赞助位始终明确标注，绝不影响排名。

如果这份列表为你节省了时间，点一个 ⭐ 能帮助更多人找到它。

[![Star History Chart](https://api.star-history.com/svg?repos=nejib1/Free-LLM&type=Date)](https://star-history.com/#nejib1/Free-LLM&Date)

**许可证：** MIT，见 [LICENSE](LICENSE)。

---

<p align="center"><sub>表格根据在线目录自动重建 — 最后更新：<!--LASTSYNC:START-->2027-01-02<!--LASTSYNC:END--></sub></p>
