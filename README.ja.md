<h1 align="center">Free-LLM — 無料 LLM API をひとつの場所に</h1>
<!--STATS:START-->
  <p align="center"><strong>98 プロバイダーから 610 以上の無料 LLM モデル</strong> — 数秒で無料モデルを見つけ、比較し、設定できます。無制限・プライベートに使えるローカル/セルフホストツールも 9 種類。</p>
<!--STATS:END-->

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><strong>🌐 ライブディレクトリ：free-llm.com</strong></a> ·
  <a href="https://free-llm.com/models" target="_blank" rel="noopener">無料モデル</a> ·
  <a href="https://free-llm.com/new-free-models" target="_blank" rel="noopener">今月の新着</a> ·
  <a href="https://free-llm.com/router" target="_blank" rel="noopener">⚡ Router</a> ·
  <a href="https://free-llm.com/integrations" target="_blank" rel="noopener">ツール連携</a> ·
  <a href="https://free-llm.com/guides" target="_blank" rel="noopener">ガイド</a> ·
  <a href="https://free-llm.com/changelog" target="_blank" rel="noopener">変更履歴</a> ·
  <a href="https://free-llm.com/submit" target="_blank" rel="noopener">プロバイダーを提案</a>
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
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-home.webp" width="900" alt="free-llm.com：無料 LLM API 一覧。制限、カードの要否、毎日の動作確認つき"></a>
</p>

無料の LLM API は毎週のように変わります。モデルの提供終了、無料枠へのカード登録の追加、いつの間にか終わる試用。このリポジトリはそのすべてを追いかけています。下の表はすべて **[free-llm.com](https://free-llm.com) のデータベースから毎晩自動で再生成**され、各プロバイダーは公式の料金ページ、ドキュメント、または公開モデル一覧で確認済みです。ここに載っているのは、今日実際に使えるものです。

- 🔎 **探す**：どのプロバイダーが、どのモデルを、どんな制限で無料提供しているか
- 💳 **条件がわかる**：カード、電話番号、メールアドレスが必要か、何も要らないかを全項目に明記
- ⚡ **すぐ使える**：Base URL、プロバイダーごとの実行可能なコード、Claude Code・Codex・Cursor・OpenCode の設定
- 🔁 **止まらない**：[Free-LLM Router](#-free-llm-router小さな無料枠を束ねてひとつの大きな枠に) がすべての無料キーをひとつのアドレスにまとめます
- 🤖 **自分のスタックに組み込む**：[15 フレームワークのスターター](code-examples/frameworks/)（LangChain、CrewAI、Vercel AI SDK、n8n…）、Claude などのエージェント向け [Agent Skill](skills/free-llm-apis/SKILL.md)、[全データの JSON](data/providers.json)
- 🧩 **すぐ使えるアプリ**：[無料 AI アプリ 10 本](apps/)、どれも短いファイル 1 つ（PDF と対話、Web リサーチエージェント、Telegram ボット、コードレビュー、YouTube 要約、音声メモ…）
- 📡 **今日も動くか**：全プロバイダーを毎日実際にテスト。[STATUS.md](STATUS.md) または [free-llm.com/status](https://free-llm.com/status)

> ⭐ **このリストが役に立ったら、リポジトリにスターをお願いします。** 他の開発者が見つけやすくなり、リストの更新を続ける励みになります。

<details>
<summary><strong>目次</strong></summary>

- [🚀 まずはここから：いま選ぶべき無料プロバイダー](#-まずはここからいま選ぶべき無料プロバイダー)
- [🧠 提供元が最も多い無料モデル](#-提供元が最も多い無料モデル)
- [📰 最近の変更](#-最近の変更)
- [⚡ Free-LLM Router：小さな無料枠を束ねて、ひとつの大きな枠に](#-free-llm-router小さな無料枠を束ねてひとつの大きな枠に)
- [クイックスタート：30 秒で最初のリクエスト](#クイックスタート30-秒で最初のリクエスト)
- [コーディングアシスタントを無料モデルで](#コーディングアシスタントを無料モデルで)
- [プロバイダー一覧](#プロバイダー一覧)
- [クイックリファレンス：Base URL と API キー](#クイックリファレンスbase-url-と-api-キー)
- [正確さを保つ仕組み](#正確さを保つ仕組み)
- [よくある質問](#よくある質問)
- [ガイド](#ガイド)
- [コード例](#コード例)
- [🤖 AI エージェントとアプリ向け：Agent Skill と JSON フィード](#-ai-エージェントとアプリ向けagent-skill-と-json-フィード)
- [コントリビュート](#コントリビュート)
- [🙌 コントリビューター](#-コントリビューター)
- [リンクとサポート](#リンクとサポート)

</details>

---

## 🚀 まずはここから：いま選ぶべき無料プロバイダー

どこから始めればいいか迷ったら、よくある用途ごとにひとつずつおすすめを挙げました。各行はライブデータから作られており、プロバイダーが無料でなくなれば、次の夜間同期で次点のプロバイダーに自動で入れ替わります。

<!--TOPPICKS:START-->
| 目的 | おすすめ | 無料枠 | 無料モデル |
|:---|:---|:---|:---|
| 総合力No.1（長いコンテキスト・画像） | **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 カード不要</sub> | ⏱️ モデルにより異なる（モデル別制限は現在 AI Studio 内のみ表示）<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 H…<br><sub>[詳細 →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite |
| 応答が最速 | **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 カード不要</sub> | ⏱️ chat モデルと Whisper は 10 RPM；ほとんどの chat モデルで 8K TPM<br>📅 gpt-oss / Qwen はモデルごとに 100 リクエスト/日および 200K tokens/日 | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
| 1つのキーで多数の無料モデル | **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 カード不要</sub> | ⏱️ 20 リクエスト/分<br>📅 50 リクエスト/日（$10 チャージで最大 1000） | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3 |
| 大規模オープンモデル（GLM・Kimi・Nemotron） | **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 電話認証</sub> | ⏱️ 約 40 RPM（モデルにより異なる、非公開） | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro |
| アカウント不要で試す | **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 カード不要</sub> | ⏱️ 無料モデルで1 IPあたり毎時200リクエスト（匿名利用可）<br>📅 デフォルトの無料モデルのみ | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B |
| Claude Code（Anthropic 互換エンドポイント） | **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ メール登録</sub> | ⏱️ 約 1 リクエスト/秒（Flash モデル）<br>📅 約 1,000 リクエスト/日（Flash ティア） | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| テキスト・画像・音声を1つの無料枠で | **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 カード不要</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 o…<br>📅 1 日 10,000 neurons<br><sub>[詳細 →](https://free-llm.com/provider/cloudflare-workers-ai)</sub> | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| EU 域内でホスト | **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ メール登録</sub> | ⏱️ IP ごと・モデルごとに 2 RPM（匿名、無料）；key 使用時 400 RPM（従量課金） | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| 無制限・プライベート（自分のPCで実行） | **[Ollama](https://free-llm.com/provider/ollama)**<br><sub>🟢 カード不要</sub> | 制限なし（ハードウェア次第） | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
<!--TOPPICKS:END-->

**登録条件の凡例：** 🟢 カード不要 · ✉️ メール登録 · 📱 電話認証 · 💳 カード必要（通常は請求なし）

---

## 🧠 提供元が最も多い無料モデル

同じオープンモデルが複数のプロバイダーで無料になっていることはよくあります。あるプロバイダーでレート制限にかかったりモデルが消えたりしたら、別のプロバイダーに切り替えましょう。🟢 = そのプロバイダーはカード不要。

<!--TOPMODELS:START-->
| モデル | 無料提供数 | おすすめの入口 | コンテキスト |
|:---|:---|:---|:---|
| **[GLM 5.3 Flash](https://free-llm.com/free-models/glm-5.3-flash)** | 18 社 | [OrcaRouter](https://free-llm.com/provider/orcarouter) 🟢 · [Pollinations.ai](https://free-llm.com/provider/pollinations-ai) 🟢 · [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)<br><sub>[全 18 社 →](https://free-llm.com/free-models/glm-5.3-flash)</sub> | 1M |
| **[DeepSeek V4.1 Flash](https://free-llm.com/free-models/deepseek-v4.1-flash)** | 16 社 | [Vaaya](https://free-llm.com/provider/vaaya) 🟢 · [dl.new](https://free-llm.com/provider/dl-new) 🟢 · [AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)<br><sub>[全 16 社 →](https://free-llm.com/free-models/deepseek-v4.1-flash)</sub> | 1M |
| **[GPT-OSS 120B](https://free-llm.com/free-models/gpt-oss-120b)** | 16 社 | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [Vaaya](https://free-llm.com/provider/vaaya) 🟢<br><sub>[全 16 社 →](https://free-llm.com/free-models/gpt-oss-120b)</sub> | 131K |
| **[Gemma 4 26B A4B IT](https://free-llm.com/free-models/gemma-4-26b)** | 14 社 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Google AI Studio](https://free-llm.com/provider/google-ai-studio) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢<br><sub>[全 14 社 →](https://free-llm.com/free-models/gemma-4-26b)</sub> | 262K |
| **[GLM 5.3](https://free-llm.com/free-models/glm-5.3)** | 13 社 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [SenseNova (SenseTime)](https://free-llm.com/provider/sensenova) · [Heli](https://free-llm.com/provider/heli)<br><sub>[全 13 社 →](https://free-llm.com/free-models/glm-5.3)</sub> | 1.05M |
| **[Gemma 4 31B IT](https://free-llm.com/free-models/gemma-4-31b)** | 13 社 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Google AI Studio](https://free-llm.com/provider/google-ai-studio) 🟢 · [Requesty](https://free-llm.com/provider/requesty) 🟢<br><sub>[全 13 社 →](https://free-llm.com/free-models/gemma-4-31b)</sub> | 262K |
| **[Qwen3.8 27B](https://free-llm.com/free-models/qwen3.8-27b)** | 12 社 | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)<br><sub>[全 12 社 →](https://free-llm.com/free-models/qwen3.8-27b)</sub> | 131K |
| **[DeepSeek V4.1 Flash 1214](https://free-llm.com/free-models/deepseek-v4.1-flash-1214)** | 9 社 | [OrcaRouter](https://free-llm.com/provider/orcarouter) 🟢 · [AI API](https://free-llm.com/provider/ai-api) 🟢 · [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)<br><sub>[全 9 社 →](https://free-llm.com/free-models/deepseek-v4.1-flash-1214)</sub> | 1M |
| **[GLM 4.7 Flash](https://free-llm.com/free-models/glm-4.7-flash)** | 9 社 | [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [AI API](https://free-llm.com/provider/ai-api) 🟢 · [Z.AI (GLM)](https://free-llm.com/provider/z-ai)<br><sub>[全 9 社 →](https://free-llm.com/free-models/glm-4.7-flash)</sub> | 131K |
| **[GPT-OSS 20B](https://free-llm.com/free-models/gpt-oss-20b)** | 7 社 | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [Vaaya](https://free-llm.com/provider/vaaya) 🟢<br><sub>[全 7 社 →](https://free-llm.com/free-models/gpt-oss-20b)</sub> | 131K |
| **[Kimi K3.1 Pro](https://free-llm.com/free-models/kimi-k3.1-pro)** | 7 社 | [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim) · [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs) · [ModelScope](https://free-llm.com/provider/modelscope)<br><sub>[全 7 社 →](https://free-llm.com/free-models/kimi-k3.1-pro)</sub> | 1M |
| **[Nemotron 3.5 Super VL](https://free-llm.com/free-models/nemotron-3.5-super-vl)** | 7 社 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway) 🟢 · [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)<br><sub>[全 7 社 →](https://free-llm.com/free-models/nemotron-3.5-super-vl)</sub> | 1M |
<!--TOPMODELS:END-->

**→ すべての無料モデルを名前・コンテキスト長・画像対応で検索：[free-llm.com/models](https://free-llm.com/models)**

---

## 📰 最近の変更

<!--WHATSNEW:START-->
- `2027-01-01` ⛔ **[DropRouter](https://free-llm.com/provider/droprouter)** — 無料枠終了
- `2027-01-01` ⛔ **[Runcrate](https://free-llm.com/provider/runcrate)** — 無料枠終了
- `2027-01-01` 🆕 **[AI API](https://free-llm.com/provider/ai-api)** — 新しい無料プロバイダー
- `2027-01-01` 🆕 **[UncensoredAI](https://free-llm.com/provider/uncensoredai)** — 新しい無料プロバイダー
- `2027-01-01` 🆕 **[OpenCSG](https://free-llm.com/provider/opencsg)** — 新しい無料プロバイダー
- `2027-01-01` 🆕 **[Adaption](https://free-llm.com/provider/adaption-labs)** — 新しい無料プロバイダー
- `2027-01-01` 🆕 **[TokenRouter](https://free-llm.com/provider/tokenrouter)** — 新しい無料プロバイダー
- `2026-12-31` ⛔ **[SuperToken](https://free-llm.com/provider/supertoken)** — 無料枠終了
- `2026-12-31` ⛔ **[Inferaft](https://free-llm.com/provider/inferaft)** — 無料枠終了
- `2026-12-31` 🆕 **[Reflection AI](https://free-llm.com/provider/reflection-ai)** — 新しい無料プロバイダー
- `2026-12-31` 🆕 **[LG EXAONE](https://free-llm.com/provider/lg-exaone)** — 新しい無料プロバイダー
- `2026-12-31` 🆕 **[NexRoute](https://free-llm.com/provider/nexroute)** — 新しい無料プロバイダー

**→ 全履歴: [FREE-TIER-CHANGELOG.md](FREE-TIER-CHANGELOG.md) · [free-llm.com/changelog](https://free-llm.com/changelog) · [RSS](https://free-llm.com/changelog-feed)**
<!--WHATSNEW:END-->

---

## ⚡ Free-LLM Router：小さな無料枠を束ねて、ひとつの大きな枠に

上のプロバイダーはどれも*小さな*無料枠しかなく、キーも制限もばらばらです。Router はそれらを重ね合わせます。アプリやコーディングエージェントは、あなたの PC 上の OpenAI / Anthropic 互換アドレス**ひとつ**に接続するだけ。各リクエストはその時点で使える無料モデルに送られ、あるプロバイダーが混雑したり上限に達したりすると、次のプロバイダーがすぐに応答します。

```bash
irm https://free-llm.com/install.ps1 | iex        # Windows（PowerShell）
curl -fsSL https://free-llm.com/install.sh | sh    # macOS / Linux
# Node.js の準備も管理者権限も不要。Node.js 18+ があれば npm install -g github:nejib1/Free-LLM でも可
free-llm                                # ガイド付きセットアップ後、http://localhost:4000 を開く
free-llm setup claude                   # Claude Code を無料モデルで（codex、opencode、aider も対応）
```

<p align="center"><a href="router/README.md"><img src="router/docs/dashboard.png" width="760" alt="Free-LLM Router dashboard"></a></p>

- **試すのに登録は不要**：アカウントもクレジットカードも要りません。アカウントなしで応答するプロバイダーがある間は（[free-llm.com/router](https://free-llm.com/router) に表示）、API キーなしでもそのまま動きます。無料キーは速くするためのものです。
- **ひとつのアドレスで全キー**：OpenAI、Anthropic Messages、Codex Responses、Ollama、MCP の各 API に対応
- **自動更新**：プロバイダー一覧は free-llm.com に当日中に追従し、終了したプランは自動で外れます
- **ローカルでプライベート**：あなたの PC 上で動作し、キーは暗号化して保存、各キーは対応するプロバイダーにしか送られません。アカウント不要、テレメトリなし、依存パッケージゼロ

**→ [仕組みを読む](router/README.md)** · [free-llm.com/router](https://free-llm.com/router) · [リリースノート](CHANGELOG.md)

---

## クイックスタート：30 秒で最初のリクエスト

ほとんどのプロバイダーは **OpenAI 互換エンドポイント**を提供しているので、Base URL と API キーを指定できる SDK やツールならそのまま使えます。この 2 つを差し替えるだけで、コードは変えずに済みます。例では Groq（カード不要、モデルごとに毎分 10 回・1 日 100 回）を使います。先に[キーを取得](https://console.groq.com/keys)してください。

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
    messages=[{"role": "user", "content": "レート制限を一文で説明して。"}],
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
  messages: [{ role: "user", content: "レート制限を一文で説明して。" }],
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

**プロバイダーの切り替え** = `base_url`、キー、モデル ID を変えるだけ。3 つとも[クイックリファレンス](#クイックリファレンスbase-url-と-api-キー)と各プロバイダーのページにあります。HTTP `429` が返ってきたら無料枠の上限です。時間枠のリセットを待つか、別のプロバイダーにフォールバックするか（[ガイド](https://free-llm.com/guides/free-llm-fallback-system)）、[Router](#-free-llm-router小さな無料枠を束ねてひとつの大きな枠に) に任せましょう。

---

## コーディングアシスタントを無料モデルで

| ツール | 方法 | ガイド |
|:---|:---|:---|
| **Claude Code** | Anthropic Messages API が必要：Anthropic 互換エンドポイントを持つプロバイダー（OpenRouter、Z.AI、FreeInference、ローカルの Ollama）、LiteLLM プロキシ、または `free-llm setup claude` | [`claude-code.md`](code-examples/claude-code.md) |
| **Codex CLI** | `~/.codex/config.toml` にプロバイダーを追加し、`wire_api = "chat"` を指定 | [`codex.md`](code-examples/codex.md) |
| **Cursor** | Settings → Models → OpenAI Base URL を上書きし、モデル ID を追加 | [`cursor.md`](code-examples/cursor.md) |
| **OpenCode** | `/connect`、またはプロバイダーごとの環境変数 | [`opencode.md`](code-examples/opencode.md) |

エージェントは短時間に大量のリクエストを送るため、毎分 20〜30 回の枠はすぐに制限されます。高速なプロバイダー（Groq、NVIDIA NIM）を選ぶか、Router で負荷を分散するか、ローカルモデルを使いましょう。

---

## プロバイダー一覧

無料アクセスは 3 種類に分けています。時間が経つと振る舞いがまったく違うためです。各プロバイダー名は free-llm.com のページにリンクしており、すべての無料モデル、正確な制限、設定手順、コミュニティのメモが載っています。

検索・絞り込み・並べ替えをしたい場合は、同じデータをカードまたは表で見られる[オンライン版](https://free-llm.com)をどうぞ。各プロバイダーを毎日実際にテストしています。

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-directory.webp" width="900" alt="free-llm.com provider table: sign-up, top model, free limits and live check"></a>
</p>

### ⚡ 永久無料枠

レート制限付きで継続的に使える無料アクセス。使い切ることはなく、枠は定期的にリセットされます。

<!--TABLE:PERMANENT:START-->
| プロバイダー · 登録条件 | 無料枠・制限 | 主なモデル |
|:---|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 カード不要</sub> | ⏱️ モデルにより異なる（モデル別制限は現在 AI Studio 内のみ表示）<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 Hydrogen, Gemini 3.x Flash…<br>🗓️ 完全無料<br><sub>[詳細 →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite, Gemini 3.5 Flash-Lite |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 カード不要</sub> | ⏱️ chat モデルと Whisper は 10 RPM；ほとんどの chat モデルで 8K TPM<br>📅 gpt-oss / Qwen はモデルごとに 100 リクエスト/日および 200K tokens/日<br>🗓️ 永久無料 | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B, Whisper Large v3 |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 電話認証</sub> | ⏱️ 約 40 RPM（モデルにより異なる、非公開） | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro, Nemotron 3 Nano Omni 30B (reasoning) |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 カード不要</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 on embeddings<br>📅 1 日 10,000 neurons<br>🗓️ 約 300,000 neurons/月 | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GLM 4.7 Flash |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 カード不要</sub> | ⏱️ 20 リクエスト/分<br>📅 1,000 API 呼び出し/月（トライアル key）<br>🗓️ 1,000 API 呼び出し/月（トライアル key、非商用） | Command A (111B), Command A Vision, Command A Reasoning, Command R+ (08-2024) |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ メール登録</sub> | ⏱️ 約 1 リクエスト/秒（Flash モデル）<br>📅 約 1,000 リクエスト/日（Flash ティア）<br>🗓️ 無料ティア継続中、変更の可能性あり | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 カード不要</sub> | ⏱️ 無料モデルで1 IPあたり毎時200リクエスト（匿名利用可）<br>📅 デフォルトの無料モデルのみ<br>🗓️ 無料プラン、期限なし | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B, Particle-1 |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ メール登録</sub> | ⏱️ IP ごと・モデルごとに 2 RPM（匿名、無料）；key 使用時 400 RPM（従量課金）<br>🗓️ No monthly cap on anonymous access | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GPT OSS 20B |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 電話認証</sub> | ⏱️ 同時実行数はプラットフォーム負荷に応じて動的に制限<br>📅 200 Magicubes per day at login, +50 with a linked Alibaba Cloud account; about 0.5, 1 or 2 per…<br>🗓️ 無料、請求なし<br><sub>[詳細 →](https://free-llm.com/provider/modelscope)</sub> | DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash, DeepSeek V4.1 Flash (1214), Qwen3.8 27B |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ メール登録</sub> | ⏱️ 非公開（「寛大なクォータ」；レート制限時はHTTP 429）<br>📅 公表された1日の上限なし | DeepSeek V4 Flash, Qwen3.6 35B A3B, BGE-M3 (embeddings) |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 電話認証</sub> | ⏱️ 無料モデルの固定制限、ログイン後コンソールに表示<br>📅 公開サイトに未記載<br>🗓️ 本人確認後に無料モデルが利用可能 | Qwen3.5 4B, GLM-Z1 9B, Qwen2.5 7B Instruct, GLM-4 9B 0414 |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 電話認証</sub> | ⏱️ 無料Flashモデルは同時実行数が低い（GLM-4.7-Flashは同時1リクエストと報告） | GLM-4.7-Flash, GLM-4.5-Flash, GLM-4-Flash-250414, GLM-4.6V-Flash (vision) |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 カード不要</sub> | ⏱️ API キーが必要（匿名アクセス廃止）；カード不要<br>📅 無料利用はダッシュボードで獲得した Quest Pollen から支払い<br>🗓️ 無料利用はダッシュボードで獲得した Quest Pollen から支払い | GLM 5.3 Flash, GPT-OSS 20B, DeepSeek V4.1 Flash 1017, Kimi K2.6 |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 カード不要</sub> | ⏱️ 30 requests per minute<br>📅 200,000 tokens per day, shared across free models<br>🗓️ No separate monthly limit stated | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 26B, GPT-OSS 20B |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 カード不要</sub> | ⏱️ キュー制；匿名リクエストは最低優先度、登録ユーザーはkudosで優先度を獲得<br>📅 固定上限なし（ボランティア容量） | Qwen3.8 Flash Next, L3 8B Stheno v3.2, Llama 3.2 3B Instruct |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 カード不要</sub> | ⏱️ 30 requests/min and 4 concurrent requests per key (provider-stated) | Qwen3 14B, Qwen3 32B FP8, Qwen2.5 14B Instruct |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 カード不要</sub> | ⏱️ 30 RPM<br>📅 500 requests/day（2026年11月2日以降に作成されたアカウントは約100/day）<br>🗓️ 無料プラン、カード不要、2つのAPI keys | plugsky-micro, plugsky-lite |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ メール登録</sub> | ⏱️ :freeモデルで5 RPM<br>📅 1日200リクエスト<br>🗓️ Starterプラン無料、共有キュー | Gemma 4 26B A4B IT ChimeraX (free), Gemma 4 26B A4B IT Darksoul (free), Gemma 4 26B A4B IT Luminous (free), Gemma 4 26B A4B IT Moonlight (free) |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ メール登録</sub> | ⏱️ ベースラインのレート制限（数値は未公表） | MiniMax M3, MiniMax M2.5, Nemotron 3 Ultra, Auto router |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ メール登録</sub> | ⏱️ ユーザーあたり10リクエスト/分（申請で増加可：sealion@aisingapore.org） | Qwen SEA-LION v4.5 27B Instruct, Llama SEA-LION v3.5 70B Reasoning, Qwen SEA-LION v5 27B, SEA-Guard (safety) |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ メール登録</sub> | ⏱️ 第三者リストによると、アカウントあたり約30 RPM（動画2 RPM） | Agnes 3.0 Flash, Agnes Video 2.5 Flash (video), Agnes Image 2.1 Flash (image), Agnes Image 2.5 Flash (image) |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ メール登録</sub> | ⏱️ 毎秒5リクエスト、200 RPM（テキストモデル）；OCRは20 RPM<br>📅 1日の上限は非公開 | Typhoon 2.5 30B A3B Instruct, Typhoon OCR 1.5, Typhoon ASR Realtime (speech to text) |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ メール登録</sub> | ⏱️ Not published; can vary by account<br>🗓️ No subscription fee | DeepSeek V4.1 Flash 1214 (free), Nemotron 3 Nano Omni 30B (free) |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ メール登録</sub> | ⏱️ 60 requests/min and 5 concurrent requests per end user<br>📅 1,000 requests per end user per UTC day<br>🗓️ $0 managed tier; workspace-level circuit breakers also apply | Kado Standard (DeepSeek-V4.1-Flash-1017) |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ メール登録</sub> | ⏱️ Requests and tokens per minute, shown only in the console<br>🗓️ Free for a limited time (30 days' notice promised before fees) | Raon-1 Mini |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ メール登録</sub> | ⏱️ 組織ごと、モデルごとのRPM/TPM（値はコンソールのみ表示） | Qwen3.5 4B (free) |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 電話認証</sub> | ⏱️ 120,000 points per rolling 5 hours<br>📅 1,200,000 points per rolling week, plus a separate Flash-Lite pool (60,000 per 5 hours, 600,00…<br><sub>[詳細 →](https://free-llm.com/provider/sensenova)</sub> | SenseNova 6.8 Flash Lite, SenseNova 6.9 Flash, DeepSeek V4.1 Flash (1214), GLM-5.3 |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 電話認証</sub> | ⏱️ HTTPドキュメントには未公表<br>📅 未公表（Liteは無料） | Spark Lite |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 カード必要</sub> | 📅 20,000 tokens a day<br>🗓️ 無料、請求なし | Aion 2.0, Aion 3.0 Mini, Aion 3.5 Mini |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 カード必要</sub> | ⏱️ 標準レート制限（数値非公開）<br>📅 無料モデルのみ（月次クレジットなし）<br>🗓️ $0 plan for the free models inside Hermes Agent | Upstage Solar Mini 4.5 |
<!--TABLE:PERMANENT:END-->

### 💰 更新型クレジット

毎日または毎月補充される無料枠（クレジット、トークン、neurons）。

<!--TABLE:RENEWABLE:START-->
| プロバイダー · 登録条件 | 無料枠・制限 | 主なモデル |
|:---|:---|:---|
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 カード不要</sub> | 🎁 50 リクエスト/日（$10 チャージで最大 1000）<br>⏱️ 20 リクエスト/分 | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3, Nemotron 3.5 Super VL |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ メール登録</sub> | 🎁 $5/月<br>⏱️ モデルごとの上限が有料ティアより低い（超過時429） | GPT-OSS 120B, GLM-4.7 Flash, Nemotron 3.5 Lightning (free), Llama 3.3 70B |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 カード不要</sub> | 🎁 200 リクエスト/日（新規組織）/ 1,000/日（有料組織）、無料モデル間で共有<br>⏱️ 無料モデル 20 RPM（有料組織 60 RPM） | Gemma 4 31B IT, Nemotron 3.5 Lightning 30B A3B, Nemotron 3 Nano Omni Reasoning, NVIDIA Nemotron 3 Ultra |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 カード不要</sub> | 🎁 Daily budget shared by all accounts; when used up, free requests are refused until 00:00 UTC<br>⏱️ 20 requests per minute, 4 concurrent requests per account | gpt-oss-120b, Gemma 4 31B IT, DeepSeek V4.1 Flash 1214, GLM 4.7 Flash |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 カード不要</sub> | — | MiniMax M3, MiniMax M2.7, DeepSeek Flash, DeepSeek V4 Pro |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 カード不要</sub> | 🎁 50 text requests, 5 images and 3 videos per day<br>⏱️ Not published for the free tier | Gemma 4 31B IT, Qwen3.5 9B, Trinity Mini |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 カード不要</sub> | 🎁 Not specified<br>⏱️ Not specified | Inola Decider Mini, Inola Resolver, Inola Cordon Mini |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 カード不要</sub> | 🎁 20 requests and 10,000 tokens per account (60 requests and 30,000 tokens with Telegram linked)…<br>⏱️ 1 request per second per key, one request at a time<br><sub>[詳細 →](https://free-llm.com/provider/nexroute)</sub> | Granite 4.0 H Micro, BGE Base EN v1.5 |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 カード不要</sub> | 🎁 50 requests/day without top-up, reset at 00:00 UTC<br>⏱️ 10 RPM without top-up | GLM 5.3 Flash (Free), DeepSeek V4.1 Flash 1214 (Free) |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 カード不要</sub> | 🎁 No daily limit published<br>⏱️ No per-minute limit published; standard route (providers measured at 60 tok/s or more) | DeepSeek V4.1 Flash |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 カード不要</sub> | 🎁 200 requests/day per person (3,000/day shared by all users), resets at 00:00 UTC<br>⏱️ 6 requests/minute, 2 concurrent per person | Qwen3 14B |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ メール登録</sub> | 🎁 アカウントあたり100リクエスト/日と1M tokens/日（一部は500 RPD、例：glm-4.7-flash-free、coding-minimax-m3-free）<br>⏱️ ほとんどの*-freeルートでアカウントあたり5 RPM | Gemma 4 26B A4B IT (free), Gemma 4 31B IT (free), GLM 5.3 (free), GLM 4.7 Flash (free) |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ メール登録</sub> | 🎁 100 requests/day per account<br>⏱️ 10 requests/minute per account | Gemma 4 26B A4B, GLM 5.3, Gemma 4 31B, Nemotron 3.5 Super VL |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ メール登録</sub> | 🎁 Tier 1：50-500無料モデルリクエスト/日（モデルにより異なる）<br>⏱️ Tier 1（無料）：20-200 RPM | GLM 4.7 Flash (needs a $1 deposit), Mistral Small 3.2 24B, L3 8B Stheno v3.2, Manta Pro 1.0 (needs a $1 deposit) |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ メール登録</sub> | 🎁 No daily quota published<br>⏱️ Free models: 10 requests/minute, 1 or 2 at a time; not published for the trial credit | DeepSeek V4.1 Flash 1214, Kimi K3.1 Pro, MiniMax M3.1 Flash, Kimi K3.1 Pro Abliterated |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ メール登録</sub> | 🎁 モデルごとの日次許容量（例: dated previews で 200K トークン/日）<br>⏱️ 非公開；アカウント初回 24 時間は許容量が低い | DeepSeek V4.1 Flash, Nemotron 3.5 Super VL (free), Qwen3.8 Flash Next, Nemotron 3 Ultra 550B |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ メール登録</sub> | 🎁 25 free calls a day in total<br>⏱️ Up to 20 calls/hour per model (each model shows its own limit); one free request at a time | Qwen3.5 0.8B, Qwen3.5 2B, Granite 3.3 2B, EmbeddingGemma 2 270M |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ メール登録</sub> | 🎁 Large group 5 requests/day (20 after a top-up); small group 50 requests/day (1,000 after a top…<br>⏱️ Large-model group: 2 RPM; small-model group: 20 RPM<br><sub>[詳細 →](https://free-llm.com/provider/poixe-aipoixe-ai)</sub> | GPT OSS 120B, GPT OSS 20B, GPT-4o mini, GPT-4.1 mini |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ メール登録</sub> | 🎁 5M tokens per day (claimed manually in the console); claude-fable-5.2 and glm-5.4 share 1M tok…<br>⏱️ 5 RPM, 5 concurrent requests<br><sub>[詳細 →](https://free-llm.com/provider/aethercomputee)</sub> | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.4, MiMo 2.6 Flash |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ メール登録</sub> | 🎁 1日60加重単位（クレジットありで120）、00:00 UTCにリセット<br>⏱️ 10 RPM（クレジットがあれば20 RPM）、同時2リクエスト | Nemotron 3.5 Lightning (free), Glyph Cluster (stealth), DeepSeek Flash (free), Qwen3.7 Flash |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ メール登録</sub> | 🎁 アカウントごとに 50 requests/day、無料モデル間で共有、07:00 WIB にリセット<br>⏱️ 5 requests/minute（無料モデル） | Gemma 4 26B, GLM 4.7 Flash, SEA-LION 27B |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ メール登録</sub> | 🎁 無料枠、ローリング7日間でリセット<br>⏱️ アカウントあたり毎分60・毎時1,800リクエスト（IPあたり毎分100・毎時3,000） | DeepSeek V4.1 Flash, MiMo V2.6 Flash, TH-Rudder |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ メール登録</sub> | 🎁 無料モデルの時間毎/日次のリクエストおよびトークン許容量（アカウント単位、値は非公開）<br>⏱️ アカウント固有（GET /v1/rate-limitで取得） | Llama 3.1 8B Free, Gemma E4B Free |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ メール登録</sub> | 🎁 Not published; higher if you let LG use your data for training<br>⏱️ Not published: each answer gives your limits in its headers | K-EXAONE 2.5 |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ メール登録</sub> | 🎁 毎日リセット（Flashモデルのみ）<br>⏱️ 1日の利用枠（量は非公開） | DeepSeek V4.1 Flash |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ メール登録</sub> | 🎁 $1無料クレジット、4週間ごとに更新<br>⏱️ 同時1リクエスト（オープンモデル）；10リクエスト/秒（クローズドモデル） | See provider |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 電話認証</sub> | 🎁 日次上限は points（pts）単位、アカウントごと；00:00 UTC+8 にリセット<br>⏱️ アカウントごとに 20 RPM、API key ごとに 30 RPM、IP ごとに 120 RPM、key ごとに 8 concurrent requests | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 電話認証</sub> | 🎁 No daily limit published<br>⏱️ ネットワーク制限（docs.gonkabroker.com Limits & Quotas参照） | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 電話認証</sub> | 🎁 ユーザーあたり100無料呼び出し/日（無料体験アクセスtoken） | GLM 5.3 Flash, DeepSeek V4 Flash 0731 |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 電話認証</sub> | 🎁 1M tokens/day on DeepSeek V4.1 Flash, 4M on other chat models, per organization, reset at 00:0…<br>⏱️ 2.5 to 20 requests/minute depending on the model (2.5 on DeepSeek V4.1 Flash 1214)<br><sub>[詳細 →](https://free-llm.com/provider/munito-ai)</sub> | DeepSeek V4.1 Flash 1214 |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 カード必要</sub> | 🎁 プロバイダー参照<br>⏱️ 120 calls/minute per key for each kind of call; 1 concurrent call on free accounts | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma 4 26B, Qwen3.8 27B |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 カード必要</sub> | 🎁 毎月 $5 の無料クレジット（支払い方法の登録が必要）<br>⏱️ Free プランでは非公開（flex window が最も緩い） | GLM 5.3 Flash, GLM 5.3, Gemma 4 31B IT, Kimi K3 |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 カード必要</sub> | 🎁 300,000 tokens/月 + 20 CUH/月<br>⏱️ 約2リクエスト/秒（Lite） | GPT-OSS 120B, Llama 3.3 70B Instruct, Mistral Small 3.1 24B, Granite 4 H Small |
| **[Modal](https://free-llm.com/provider/modal)**<br><sub>💳 カード必要</sub> | 🎁 プロバイダー参照<br>⏱️ No per-token quota; Starter allows up to 10 concurrent GPUs | GPT-OSS 120B, Gemma 4 26B A4B IT, Qwen3.5 9B, Qwen3.6 27B |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 カード必要</sub> | 🎁 Daily allowance shown in your account<br>⏱️ Requests and tokens per minute, shown in the headers of each answer | Beam 1.0 |
<!--TABLE:RENEWABLE:END-->

### 🎁 一度きりの試用クレジット

登録時に一度だけもらえるクレジットで、使い切ったら終わりです。有料化の前に大型モデルを試すのに向いています。

<!--TABLE:TRIAL:START-->
| プロバイダー · 登録条件 | 無料クレジット | 主なモデル |
|:---|:---|:---|
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 カード必要</sub> | 🎁 確認済みの支払い方法追加後 $5（30日で期限切れ）<br>⌛ 30 日間 | GPT OSS 120B, Qwen 3.8 27B, Inkling 2 Small |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 カード必要</sub> | 🎁 100万 tokens（+60分音声文字起こし）、全サーバーレスモデル<br>⌛ 一度きり | GPT-OSS 120B, DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash (1214), Gemma 4 26B A4B IT |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ メール登録</sub> | 🎁 $1 starter credit for new accounts<br>⌛ 一度きり | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.3, Kimi K3.1 Pro |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ メール登録</sub> | 🎁 ~1M tokens per model, 90 days (Singapore region; selected models, list last reduced Dec 23, 20…<br>⌛ モデルごとに一回限り<br><sub>[詳細 →](https://free-llm.com/provider/qwen-alibaba)</sub> | Qwen3.8 Flash, Qwen3.8 Max, Qwen4 Max, Qwen4 35B A3B |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 カード不要</sub> | 🎁 Trial credit at sign-up ($30 mentioned by Baseten in November 2026) | GLM 5.3 Flash, GPT OSS 120B, GLM 5.3, DeepSeek V4.1 Flash 1214 |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 カード不要</sub> | 🎁 10M free tokens per new API key, non-commercial use<br>⌛ One-time, per key | Jina Embeddings v5 Text Small, Jina Embeddings v5 Text Nano, Jina Embeddings v5 Omni Small, Jina Embeddings v3 |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 カード不要</sub> | — | GLM 5.3 Flash (Uncensored), Gemma 4 26B (Uncensored), GLM 5.3 (Uncensored), DeepSeek V4.1 Flash 1214 (Uncensored) |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 カード不要</sub> | 🎁 $0.20 at sign-up<br>⌛ 30 日間 | DeepSeek V4.1 Flash (Uncensored), DeepSeek V4.1 Flash (Uncensored Fast), GLM-5.3 (Uncensored), Kimi K3.1 Pro (Uncensored) |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 カード不要</sub> | 🎁 5 euros at sign-up<br>⌛ 90 日間 | GPT-OSS 120B, Gemma 4 31B IT, GLM-5.3, MiniMax M3.1 Flash |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 カード不要</sub> | 🎁 50 requests and $0.50 of usage a day<br>⌛ 10 days | GPT-OSS 120B, Gemma 4 31B IT, DeepSeek V4 Flash, Qwen3.6 27B |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 カード不要</sub> | 🎁 $2 at sign-up<br>⌛ 364 days | LFM3 1.7B, LFM3 VL 2B, LFM3 Omni 2B, LFM2.5 24B A2B |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 カード不要</sub> | 🎁 サインアップで100無料クレジット（約$1、$0.01/クレジット）<br>⌛ 一回限り、その後は従量課金 | Gemma 4 26B A4B IT, Qwen3.8 27B, Qwen3.5 0.8B, DiffusionGemma 26B A4B |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 カード不要</sub> | — | DeepSeek V4.1 Flash 1214 (Abliterated) |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 カード不要</sub> | 🎁 10M tokens per account, once | Arka 1.3 Max |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 カード不要</sub> | — | Huihui Qwen3.8 27B Abliterated |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ メール登録</sub> | 🎁 5 points at sign-up<br>⌛ 30 日間 | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ メール登録</sub> | 🎁 amount not published<br>⌛ Unused credits do not expire | GLM-5.3 Flash, Gemma 4 26B A4B, Gemma 4 31B, Qwen4 35B A3B |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ メール登録</sub> | — | GLM 5.3 Flash, GLM 5.3, DeepSeek V4.1 Flash 1214, Kimi K3 |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ メール登録</sub> | 🎁 200M free tokens per current model (voyage-4, code-4, rerank-3); 50M on finance and law<br>⌛ アカウントごと、モデルごとに 1 回限り | Voyage 4 Large, Voyage 4, Voyage 4 Lite, Voyage Multimodal 3.5 |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ メール登録</sub> | 🎁 $1 at sign-up | GLM 5.3 Flash, DeepSeek V4.1 Flash, Kimi K3.1 Pro, DeepSeek V4.1 Flash Uncensored |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ メール登録</sub> | 🎁 Starting credit, amount not published | GLM 5.3 Flash, GPT OSS 120B, DeepSeek V4.1 Flash, Qwen 3.8 27B |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ メール登録</sub> | 🎁 $2 at sign-up | Qwen SEA-LION v5 27B, Gemma SEA-LION v4 27B IT, Apertus v1.5 70B, ALIA 40B Instruct |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ メール登録</sub> | 🎁 100M tokens, once per account | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ メール登録</sub> | 🎁 30 free API calls, once per account | GPT-4o (via Coze), Gemini 1.5 Pro (via Coze) |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ メール登録</sub> | 🎁 無料枠クォータにアクセス、請求先アカウント不要<br>⌛ 新規 Google Cloud ユーザーは最大 90 日間 | Gemini 3.1 Pro Preview, Gemini 3 Flash Preview |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ メール登録</sub> | 🎁 $2 free voucher on signup<br>⌛ 一度きり | Kimi K2.7 Code |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ メール登録</sub> | 🎁 一部モデルで無料回数に制限あり<br>⌛ 一度きり | See provider |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 電話認証</sub> | 🎁 30日間トライアル、1日1M tokens、カード不要<br>⌛ 30 日間 | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 31B, GLM-5.3 |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 電話認証</sub> | 🎁 500K tokens per model, once | Doubao Seed 2.1 Pro, Doubao Seed 2.1 Turbo, Doubao Seed Evolving |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 電話認証</sub> | 🎁 1,000 credits, once | Qwen3.6 Plus, LingDT 3.0 Flash |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 電話認証</sub> | 🎁 サインアップでINR 100無料クレジット<br>⌛ One-time; credits never expire | Sarvam 105B, Sarvam 105B Conversations |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 カード必要</sub> | 🎁 言語モデルごとに1M無料tokens、アカウントごとモデルごとに1回<br>⌛ 90 days after claim (promo page; the docs say 1 year); campaign announced until December 31, 2…<br><sub>[詳細 →](https://free-llm.com/provider/tencent-tokenhub)</sub> | See provider |
<!--TABLE:TRIAL:END-->

### 🖥️ ローカル / セルフホスト（無制限・プライベート・永久無料）

| ツール | 種類 | 特徴 |
|:---|:---|:---|
| [Ollama](https://ollama.com/) | CLI + API | 100 以上のモデル、GPU アクセラレーション、OpenAI 互換エンドポイント |
| [LM Studio](https://lmstudio.ai/) | デスクトップ GUI | 任意の GGUF モデル、モデルブラウザ内蔵、オフライン利用可 |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | C/C++ エンジン | 任意の GGUF を実行、依存関係が最小限 |
| [GPT4All](https://gpt4all.io/) | デスクトップアプリ | CPU のみで動作、GPU 不要、オープンソース（2025 年 2 月以降リリースなし） |
| [Jan.ai](https://jan.ai/) | デスクトップアプリ | プライバシー重視、100% オフラインの ChatGPT 代替 |
| [Off Grid AI Desktop](https://github.com/off-grid-ai/OGAD) | デスクトップアプリ | ローカルの GGUF モデルでチャット・画像生成・ファイル検索、OpenAI 互換のローカル API、コアは AGPL-3.0 |
| [KoboldCpp](https://github.com/LostRuins/koboldcpp) | 単一実行ファイル | 創作・ロールプレイ向けに最適化、GGUF 対応 |
| [llamafile](https://github.com/mozilla-ai/llamafile) | 単一実行ファイル | クロスプラットフォーム、llama.cpp + Cosmopolitan Libc |
| [Text Generation WebUI](https://github.com/oobabooga/textgen) | Gradio UI | 高度にカスタマイズ可能、上級者向けローカル実験に |
| [Rapid-MLX](https://github.com/raullenchai/Rapid-MLX) | CLI + API | Apple Silicon Mac 専用（MLX）、OpenAI / Anthropic 互換エンドポイント、Apache-2.0。既定で匿名の利用統計を送信、`--no-telemetry` で無効化 |
| [BentoML](https://github.com/bentoml/BentoML) | 推論プラットフォーム | 任意の AI/ML モデルをどこにでもデプロイ、本番運用グレード |

---

## クイックリファレンス：Base URL と API キー

現在無料のホスト型プロバイダーすべてについて、OpenAI 互換クライアントに貼り付ける Base URL と、キー作成ページへの直接リンクをまとめました。登録が簡単な順に並んでいます。

<!--TABLE:QUICKREF:START-->
| プロバイダー · 登録条件 · API キー | OpenAI 互換 Base URL |
|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://aistudio.google.com/)</sub> | `https://generativelanguage.googleapis.com/v1beta/openai` |
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://openrouter.ai/)</sub> | `https://openrouter.ai/api/v1` |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://console.groq.com/)</sub> | `https://api.groq.com/openai/v1` |
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 カード必要 · [🔑&nbsp;キー](https://cerebras.ai/inference)</sub> | `https://api.cerebras.ai/v1` |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://build.nvidia.com/explore/discover)</sub> | `https://integrate.api.nvidia.com/v1` |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://dash.cloudflare.com/)</sub> | `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1` |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://cohere.com/)</sub> | `https://api.cohere.ai/compatibility/v1` |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://z.ai/)</sub> | `https://api.z.ai/api/paas/v4` |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://kilo.ai/gateway)</sub> | `https://ai-gateway.kilo.ai/api/v1` |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 カード必要 · [🔑&nbsp;キー](https://console.scaleway.com/generative-api/models)</sub> | `https://api.scaleway.ai/v1` |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://endpoints.ai.cloud.ovh.net/)</sub> | `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1` |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://vercel.com/ai-gateway)</sub> | `https://ai-gateway.vercel.sh/v1` |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://fireworks.ai/)</sub> | `https://api.fireworks.ai/inference/v1` |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://bailian.console.alibabacloud.com/)</sub> | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://modelscope.cn)</sub> | `https://api-inference.modelscope.cn/v1` |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://requesty.ai/)</sub> | `https://router.requesty.ai/v1` |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://freeinference.org)</sub> | `https://freeinference.org/v1` |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://www.siliconflow.cn/pricing)</sub> | `https://api.siliconflow.cn/v1` |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://docs.bigmodel.cn/cn/guide/start/model-overview)</sub> | `https://open.bigmodel.cn/api/paas/v4` |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://aiapi.network/)</sub> | `https://aiapi.network/v1` |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://www.baseten.co/)</sub> | `https://inference.baseten.co/v1` |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://pages.edgeone.ai/use-cases/free-llm-api)</sub> | `https://ai-gateway.edgeone.link/v1` |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://jina.ai/embeddings/)</sub> | `https://api.jina.ai/v1` |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://uncensoredai.click/)</sub> | `https://api.uncensoredai.click/v1` |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://bf16.ai/)</sub> | `https://api.bf16.ai/v1` |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://infercom.ai)</sub> | `https://api.infercom.ai/v1` |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://pollinations.ai)</sub> | `https://gen.pollinations.ai/v1` |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://vaaya.ai/free-llm-api)</sub> | `https://vaaya.ai/api/llm/v1` |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://inferbase.ai)</sub> | `https://api.inferbase.ai/v1` |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://www.liquid.ai/api)</sub> | `https://api.liquid.ai/openai/v1` |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://docs.vlm.run/gateway/rate-limits)</sub> | `https://gateway.vlm.run/v1/openai` |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://aihorde.net)</sub> | `https://oai.aihorde.net/v1` |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://clod.io)</sub> | `https://api.clod.io/v1` |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://flopmesh.com/broker)</sub> | `https://api.flopmesh.com/v1` |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://inola.ai/)</sub> | `https://api.inola.ai/v1` |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://nexroute.run/)</sub> | `https://nexroute.run/v1` |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://www.orcarouter.ai/)</sub> | `https://api.orcarouter.ai/v1` |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://plugsky.com/)</sub> | `https://api.plugsky.com/v1` |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://antirefusal.com/en/)</sub> | `https://api.antirefusal.com/v1` |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://arka.builditomi.com/)</sub> | `https://api.builditomi.com/v1` |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://dl.new/)</sub> | `https://api.dl.new/v1` |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://api.tensornet.app/)</sub> | `https://api.tensornet.app/v1` |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 カード不要 · [🔑&nbsp;キー](https://platform.trueopen.ai/)</sub> | `https://llm.trueopen.ai/v1` |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://aihubmix.com)</sub> | `https://aihubmix.com/v1` |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://getheli.ru/)</sub> | `https://getheli.ru/v1` |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://docs.meganova.ai/tiers)</sub> | `https://api.meganova.ai/v1` |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://notebooks.amd.com/tokenlab)</sub> | `https://api.tokenlab.amd.com/v1` |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://uncensoredlabs.dev/)</sub> | `https://uncensoredlabs.dev/v1` |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://docs.adaptionlabs.ai/inference-stacks/models/)</sub> | `https://api.prod.adaptionlabs.ai/api/v1` |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://opencsg.com/)</sub> | `https://opencsg.com/aigateway/v1` |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://docs.voyageai.com/docs/pricing)</sub> | `https://api.voyageai.com/v1` |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://hackrouter.ai/)</sub> | `https://api.hackrouter.ai/v1` |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://llmtr.com/en/terms)</sub> | `https://llmtr.com/v1` |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://inpherio.co.uk/)</sub> | `https://inpherio.co.uk/v1` |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://poixe.com/)</sub> | `https://api.poixe.com/v1` |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://routeway.ai/)</sub> | `https://api.routeway.ai/v1` |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://aethercomputee.com/)</sub> | `https://api.aethercomputee.com/v1` |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://architect.co/inference/)</sub> | `https://router.inference.ai.exchange/v1` |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://bazaarlink.ai/free)</sub> | `https://api.bazaarlink.ai/v1` |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://llm.kiwi/pricing)</sub> | `https://api.llm.kiwi/v1` |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://platform.publicai.co/docs)</sub> | `https://api.publicai.co/v1` |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://docs.sea-lion.ai/guides/inferencing/api)</sub> | `https://api.sea-lion.ai/v1` |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://agnes-ai.com)</sub> | `https://apihub.agnes-ai.com/v1` |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://inference.dahl.global/)</sub> | `https://inference.dahl.global/v1` |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://kiosapi.id/pricing)</sub> | `https://api.kiosapi.id/v1` |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://opentyphoon.ai)</sub> | `https://api.opentyphoon.ai/v1` |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://tokenharbor.ai)</sub> | `https://tokenharbor.ai/v1` |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://www.coze.com/)</sub> | `https://api.coze.com/v1` |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview)</sub> | <sub>独自 API のみ — [設定ガイド](https://free-llm.com/provider/vertex-ai-express)</sub> |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://simplellm.eu/docs/)</sub> | `https://api.simplellm.eu/v1` |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://tokenrouter.com/models)</sub> | `https://api.tokenrouter.com/v1` |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://www.hpc-ai.com/model-apis)</sub> | `https://api.hpc-ai.com/inference/v1` |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://kado.so/)</sub> | `https://api.kado.so/v1` |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://raon.krafton.ai/en/)</sub> | `https://raon-api.krafton.ai/v1` |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://docs.exaone.ai/en)</sub> | `https://api.exaone.ai/v1` |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://docs.mixlayer.com/credits-and-limits)</sub> | `https://models.mixlayer.ai/v1` |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://zro.moonmath.ai)</sub> | `https://zro.moonmath.ai/v1` |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://docs.bytez.com/model-api/docs/billing)</sub> | `https://api.bytez.com/models/v2/openai/v1` |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ メール登録 · [🔑&nbsp;キー](https://replicate.com/)</sub> | <sub>独自 API のみ — [設定ガイド](https://free-llm.com/provider/replicate)</sub> |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://regolo.ai)</sub> | `https://api.regolo.ai/v1` |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://developer.amd.com.cn/radeon/tokenfactory)</sub> | `https://developer.amd.com.cn/radeon/api/v1` |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://www.sensenova.cn/token-plan)</sub> | `https://token.sensenova.cn/v1` |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://gonkabroker.com)</sub> | `https://proxy.gonkabroker.com/v1` |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://www.volcengine.com/product/ark)</sub> | `https://ark.cn-beijing.volces.com/api/v3` |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://maas.antdigital.com/)</sub> | `https://maas-api.antdigital.com/v1` |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://moark.com/docs/FAQ)</sub> | `https://api.moark.com/v1` |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://www.sarvam.ai/api-pricing)</sub> | `https://api.sarvam.ai/v1` |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://www.xfyun.cn/doc/spark/HTTP调用文档.html)</sub> | `https://spark-api-open.xf-yun.com/v1` |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 電話認証 · [🔑&nbsp;キー](https://munito.ai)</sub> | `https://api.munito.ai/inference/v1` |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 カード必要 · [🔑&nbsp;キー](https://axforge.ai/)</sub> | `https://api.axforge.ai/v1` |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 カード必要 · [🔑&nbsp;キー](https://docs.sailresearch.com/pricing)</sub> | `https://api.sailresearch.com/v1` |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 カード必要 · [🔑&nbsp;キー](https://www.ibm.com/products/watsonx-ai/pricing)</sub> | <sub>独自 API のみ — [設定ガイド](https://free-llm.com/provider/ibm-watsonx)</sub> |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 カード必要 · [🔑&nbsp;キー](https://www.aionlabs.ai/pricing/)</sub> | `https://api.aionlabs.ai/v1` |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 カード必要 · [🔑&nbsp;キー](https://portal.nousresearch.com)</sub> | `https://inference-api.nousresearch.com/v1` |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 カード必要 · [🔑&nbsp;キー](https://platform.reflection.ai/)</sub> | `https://api.reflection.ai/openai/v1` |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 カード必要 · [🔑&nbsp;キー](https://www.tencentcloud.com/act/pro/tokenhub)</sub> | `https://tokenhub-intl.tencentcloudmaas.com/v1` |
<!--TABLE:QUICKREF:END-->

---

## 正確さを保つ仕組み

- **公式情報のみ。** 掲載前に、無料枠をプロバイダー自身の料金ページ、ドキュメント、または公開 `/v1/models` 一覧で確認します。第三者のリストやブログ記事は根拠にしません。
- **毎晩再生成。** この README の表、[無料枠の変更履歴](FREE-TIER-CHANGELOG.md)、Router のカタログスナップショットは、free-llm.com のデータベースから毎日再生成されます。表を手で編集しても上書きされるため、修正はデータ側で行います。
- **黙って消えることはありません。** モデルやプロバイダーが無料でなくなった場合は、削除するのではなく、その旨を日付とともに[変更履歴](https://free-llm.com/changelog)（[RSS](https://free-llm.com/changelog-feed)）に記録します。
- **読者が正確さを支えています。** 多くの変更は、無料枠の終了に気づいた利用者からの報告です。見つけたら公式ページのリンクを添えて[修正を報告](https://github.com/nejib1/Free-LLM/issues/new/choose)するか、プロバイダーページの報告ボタンを使ってください。
- **キープールは掲載しません。** 他社モデルへのアクセスを転売・共有するサービス（「無料 Claude/GPT キー」）は一切掲載しません。
- **公式エンドポイントとあなた自身の無料キーだけ。** リバースエンジニアリングした Web 版、他ツールの無料枠のなりすまし、「スターで解放」は一切ありません。各モデルには送信すべき正確な API ID を記載しています。

---

## よくある質問

<details>
<summary><strong>本当に無料ですか？</strong></summary>

はい、ただし制限付きです。ここでの「無料」は、支払いなしで実際に API を呼び出せることを指します。レート制限付きの無料枠、更新型の割り当て、または登録時の一回限りのクレジットです。無制限のものはなく、各プロバイダーの制限を明記しています。本当に無制限なのは Ollama などのローカルツールだけで、それは自分のハードウェアで動かすからです。
</details>

<details>
<summary><strong>クレジットカードは必要ですか？</strong></summary>

ほとんどのプロバイダーでは不要です。各項目に 🟢 カード不要、✉️ メール登録、📱 電話認証、💳 カード必要のいずれかを表示しています。請求されなくても、無料枠の有効化にカード登録が必要な場合があり、そうしたプロバイダーは明示しています。
</details>

<details>
<summary><strong>どれから始めればいいですか？</strong></summary>

多くの人には [Google AI Studio](https://free-llm.com/provider/google-ai-studio)（Gemini、長いコンテキスト、画像）、[Groq](https://free-llm.com/provider/groq-cloud)（速度）、[OpenRouter](https://free-llm.com/provider/openrouter)（1 つのキーで多数の無料モデル）がおすすめです。3 つともカード不要です。ほかの用途は[まずはここから](#-まずはここからいま選ぶべき無料プロバイダー)をご覧ください。
</details>

<details>
<summary><strong>本番環境や商用で使えますか？</strong></summary>

プロバイダー次第です。評価用や非商用に限定している無料枠もあり（例：Cohere の試用キー）、一部のゲートウェイの無料モデルはプロンプトを学習に使う場合があります。本格的に使う前に利用規約を確認し、代替手段を用意してください。無料枠は予告なく変わることがあります。
</details>

<details>
<summary><strong>プロンプトのプライバシーは守られますか？</strong></summary>

常にとは限りません。一部の無料モデル、特にアグリゲーター上のものは、入力を記録したり学習に使ったりすることがあります。プロバイダーのデータポリシーを確認し、機密情報や個人情報は無料エンドポイントに送らないでください。プライバシーが重要ならローカルモデルを使いましょう。
</details>

<details>
<summary><strong>上限に達するとどうなりますか？</strong></summary>

時間枠（プロバイダーにより毎分・毎日・毎月）がリセットされるまで、API は HTTP `429 Too Many Requests` を返します。バックオフ付きの再試行、同じモデルを提供する別のプロバイダーへの切り替え、または [Free-LLM Router](#-free-llm-router小さな無料枠を束ねてひとつの大きな枠に) の利用で動かし続けられます。
</details>

<details>
<summary><strong>機械可読なデータはありますか？</strong></summary>

あります。[free-llm.com/catalog.json](https://free-llm.com/catalog.json) に、すべての無料プロバイダーとモデルが Base URL と制限付きで載っています。Router もこれを使っており、自由に利用できます。
</details>

---

## ガイド

[free-llm.com/guides](https://free-llm.com/guides/) の詳しいガイド（英語）。同じデータで常に最新に保たれています。

| はじめに | コーディング | さらに詳しく |
|:---|:---|:---|
| [2027 年のおすすめ無料 LLM API](https://free-llm.com/guides/best-free-llm-apis-2027) | [Claude Code を無料で使う](https://free-llm.com/guides/claude-code-free) | [レート制限に当たらないフォールバック構成](https://free-llm.com/guides/free-llm-fallback-system) |
| [無料 LLM API 完全ガイド](https://free-llm.com/guides/ultimate-free-llm-api-guide) | [コーディングに最適な無料 LLM](https://free-llm.com/guides/best-free-llm-for-coding) | [無料 LLM API のレート制限比較](https://free-llm.com/guides/free-llm-api-rate-limits) |
| [無料の Gemini API キー：制限と設定](https://free-llm.com/guides/free-gemini-api-key-setup) | [DeepSeek を API で無料利用](https://free-llm.com/guides/free-deepseek-api) | [画像を読める無料 LLM API](https://free-llm.com/guides/free-vision-llm-apis) |
| [Gemini と ChatGPT の無料枠比較](https://free-llm.com/guides/gemini-vs-chatgpt-free) | [OpenRouter の使い方](https://free-llm.com/guides/how-to-use-openrouter) | [OpenRouter の代替](https://free-llm.com/guides/openrouter-alternatives) |
| [2026 年のおすすめ無料 LLM API](https://free-llm.com/guides/best-free-llm-apis-2026) | [無料の Embeddings API](https://free-llm.com/guides/free-embeddings-api) | [Ollama でローカル LLM](https://free-llm.com/guides/local-llm-ollama-guide) |

📰 月次レポート：[2026 年 12 月の変更点](https://free-llm.com/guides/free-llm-apis-december-2026-what-changed) · [2026 年 11 月](https://free-llm.com/guides/free-llm-apis-november-2026-what-changed) · [2026 年の総まとめ](https://free-llm.com/guides/free-llm-apis-2026-year-in-review)

---

## コード例

[`code-examples/`](code-examples/) にはプロバイダーごとのフォルダーがあり、`python.py`、`javascript.js`、`curl.sh` と無料モデルをまとめた README が入っています。キーを入れればすぐ動きます。

**コーディングアシスタント別：** [Claude Code](code-examples/claude-code.md) · [Cursor](code-examples/cursor.md) · [Codex CLI](code-examples/codex.md) · [OpenCode](code-examples/opencode.md)

**フレームワーク別：** [LangChain](code-examples/frameworks/langchain-python.md) · [LangChain.js](code-examples/frameworks/langchain-js.md) · [LlamaIndex](code-examples/frameworks/llamaindex.md) · [CrewAI](code-examples/frameworks/crewai.md) · [Pydantic AI](code-examples/frameworks/pydantic-ai.md) · [OpenAI Agents SDK](code-examples/frameworks/openai-agents-sdk.md) · [Vercel AI SDK](code-examples/frameworks/vercel-ai-sdk.md) · [LiteLLM](code-examples/frameworks/litellm.md) · [Agno](code-examples/frameworks/agno.md) · [smolagents](code-examples/frameworks/smolagents.md) · [DSPy](code-examples/frameworks/dspy.md) · [Google ADK](code-examples/frameworks/google-adk.md) · [n8n](code-examples/frameworks/n8n.md) · [Dify](code-examples/frameworks/dify.md) · [Open WebUI](code-examples/frameworks/open-webui.md)（英語）

<!--CODEEX:PROVIDERS:START-->
**プロバイダー別（94 件）:** [Adaption](code-examples/adaption-labs) · [AetherComputee](code-examples/aethercomputee) · [Agnes AI](code-examples/agnes-ai) · [AI Horde (OpenAI-compatible front)](code-examples/ai-horde) · [AIHubMix (free models)](code-examples/aihubmix) · [Aion Labs](code-examples/aion-labs) · [AMD Radeon Cloud (Token Factory)](code-examples/amd-radeon-cloud-china) · [AMD Token Lab](code-examples/amd-token-lab) · [Ant Digital DTMaaS](code-examples/ant-digital-dtmaas) · [Anti-Refusal](code-examples/anti-refusal) · [Architect Inference](code-examples/architect-inference) · [Arka (BuildItOmi)](code-examples/arka-builditomi) · [AxForge](code-examples/axforge) · [Baichuan AI](code-examples/baichuan) · [Baseten](code-examples/baseten) · [BazaarLink](code-examples/bazaarlink) · [BF16](code-examples/bf16) · [Bytez](code-examples/bytez) · [Cerebras](code-examples/cerebras) · [CLoD](code-examples/clod) · [Cloudflare Workers AI](code-examples/cloudflare-workers-ai) · [Cohere](code-examples/cohere) · [Coze](code-examples/coze) · [Dahl Inference](code-examples/dahl-inference) · [dl.new](code-examples/dl-new) · [EdgeOne Makers Models](code-examples/edgeone-makers) · [Fireworks AI](code-examples/fireworks-ai) · [FLOPMesh](code-examples/flopmesh) · [FreeInference](code-examples/freeinference) · [Gonka Broker](code-examples/gonka-broker) · [Google AI Studio](code-examples/google-ai-studio) · [Google Vertex AI express mode (Gemini Enterprise Agent Platform)](code-examples/vertex-ai-express) · [Groq](code-examples/groq-cloud) · [Hackrouter](code-examples/hackrouter) · [Heli](code-examples/heli) · [HPC-AI Model APIs](code-examples/hpc-ai) · [IBM watsonx.ai (Lite plan)](code-examples/ibm-watsonx) · [iFlytek Spark Lite](code-examples/iflytek-spark) · [Inferbase](code-examples/inferbase) · [Infercom](code-examples/infercom) · [Inola](code-examples/inola) · [Inpherio](code-examples/inpherio) · [Jina AI (Embeddings / Reader API)](code-examples/jina-ai) · [Kado](code-examples/kado) · [Kilo AI Gateway](code-examples/kilo-gateway) · [Kiosapi.id](code-examples/kiosapi) · [KRAFTON Raon](code-examples/krafton-raon) · [LG EXAONE](code-examples/lg-exaone) · [Liquid AI](code-examples/liquid-ai) · [LLM.kiwi](code-examples/llm-kiwi) · [LLMTR](code-examples/llmtr) · [MegaNova AI](code-examples/meganova) · [Mixlayer](code-examples/mixlayer) · [Moark (Gitee AI)](code-examples/moark) · [ModelScope](code-examples/modelscope) · [Munito AI](code-examples/munito-ai) · [NexRoute](code-examples/nexroute) · [Nous Portal](code-examples/nous-portal) · [NVIDIA NIM](code-examples/nvidia-nim) · [OpenRouter](code-examples/openrouter) · [OpenTyphoon (Typhoon API)](code-examples/opentyphoon) · [OrcaRouter](code-examples/orcarouter) · [OVH AI Endpoints](code-examples/ovh-ai) · [Plugsky](code-examples/plugsky) · [Poixe AI](code-examples/poixe-aipoixe-ai) · [Pollinations.ai](code-examples/pollinations-ai) · [Public AI](code-examples/public-ai) · [Qwen (Alibaba)](code-examples/qwen-alibaba) · [Reflection AI](code-examples/reflection-ai) · [Regolo.ai](code-examples/regolo-ai) · [Replicate](code-examples/replicate) · [Requesty](code-examples/requesty) · [Routeway](code-examples/routeway) · [Sail Research](code-examples/sail-research) · [Sarvam AI](code-examples/sarvam-ai) · [Scaleway Generative APIs](code-examples/scaleway) · [SEA-LION API](code-examples/sea-lion) · [SenseNova (SenseTime)](code-examples/sensenova) · [SiliconFlow](code-examples/siliconflow) · [SimpleLLM](code-examples/simplellm) · [Tencent Cloud TokenHub](code-examples/tencent-tokenhub) · [TensorNet App](code-examples/tensornet-app) · [Token Harbor](code-examples/token-harbor) · [TokenRouter](code-examples/tokenrouter) · [TrueOpen](code-examples/trueopen) · [UncensoredLabs](code-examples/uncensoredlabs) · [Vaaya](code-examples/vaaya) · [Vercel AI Gateway](code-examples/vercel-ai-gateway) · [VLM Run Gateway](code-examples/vlm-run) · [Volcengine Ark (ByteDance Doubao)](code-examples/volcengine-ark) · [Voyage AI (embeddings & rerankers)](code-examples/voyage-ai) · [Z.AI (GLM)](code-examples/z-ai) · [Zhipu BigModel (China)](code-examples/zhipu-bigmodel) · [Zro (MoonMath)](code-examples/zro)
<!--CODEEX:PROVIDERS:END-->

**ローカル / セルフホスト:** [BentoML](code-examples/bentoml) · [GPT4All](code-examples/gpt4all) · [Jan.ai](code-examples/jan-ai) · [KoboldCpp](code-examples/koboldcpp) · [llama.cpp](code-examples/llama-cpp) · [llamafile](code-examples/llamafile) · [LM Studio](code-examples/lm-studio) · [Ollama](code-examples/ollama) · [Text Gen WebUI](code-examples/text-generation-webui)

<details>
<summary><strong>リポジトリ構成</strong></summary>

```
Free-LLM/
├── README.md                  ← English
├── README.zh-CN.md            ← 简体中文
├── README.zh-TW.md            ← 繁體中文
├── README.ja.md               ← 日本語（このページ）
├── README.ko.md               ← 한국어
├── FREE-TIER-CHANGELOG.md     ← 無料枠の開始・終了を日付順に記録
├── code-examples/             ← すぐ動くコード（プロバイダー別・ツール別）
├── data/providers.json        ← 全データの JSON（MIT）、毎晩再生成
├── skills/free-llm-apis/      ← Claude などのエージェント向け Agent Skill
├── apps/                      ← 無料 AI アプリ 10 本（各 1 ファイル）
├── STATUS.md                  ← 全プロバイダーの毎日の実地テスト
├── router/                    ← Free-LLM Router（ソース、テスト、ドキュメント）
├── package.json · Dockerfile  ← Router のインストール・実行
├── CHANGELOG.md               ← Router のリリースノート
├── CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md · SUPPORT.md
└── LICENSE                    ← MIT
```
</details>

---

## 🤖 AI エージェントとアプリ向け：Agent Skill と JSON フィード

**Agent Skill。** [`skills/free-llm-apis/SKILL.md`](skills/free-llm-apis/SKILL.md) を入れると、Claude Code や Claude Desktop など Skill を読むエージェントが無料プロバイダーを選べるようになります（Base URL、制限、登録条件、モデル ID）。このページと同じデータから毎晩再生成されます。

```bash
mkdir -p ~/.claude/skills/free-llm-apis
curl -fsSL https://raw.githubusercontent.com/nejib1/Free-LLM/main/skills/free-llm-apis/SKILL.md -o ~/.claude/skills/free-llm-apis/SKILL.md
```

**JSON フィード。** 全プロバイダーと無料モデル（`base_url`、制限、登録条件、モデル ID）、MIT ライセンス：

| ソース | URL |
|:---|:---|
| ライブ | `https://free-llm.com/catalog.json` |
| CDN（毎日） | `https://cdn.jsdelivr.net/gh/nejib1/Free-LLM@main/data/providers.json` |
| 中国本土向けミラー | `https://cdn.jsdmirror.com/gh/nejib1/Free-LLM@main/data/providers.json` |

---

## コントリビュート

いちばん役立つ貢献は修正の報告です。無料枠の変化は、ひとりでは追いきれないほど速いからです。

1. **誤りや古い情報を見つけたら：** プロバイダーの公式ページのリンクを添えて[データ修正を報告](https://github.com/nejib1/Free-LLM/issues/new/choose)してください。PR で表を直接編集しても構いません。表は毎晩再生成されるため、内容をデータベースに反映し、あなたを共同作成者としてクレジットします。
2. **載っていないプロバイダーがあれば：** [提案フォーム](https://free-llm.com/submit)か「Add a provider」の issue フォームをお使いください。サービス提供者自身による提案も歓迎です（その旨を書いてください）。
3. **未対応ツールの設定があれば：** [`code-examples/`](code-examples/) や Router への PR を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) をご覧ください。

**掲載基準：** 実際に使える無料 API アクセス（無料枠、更新型の割り当て、または明示された試用クレジット）であること、一般公開されていること（ウェイトリストやクローズドベータは不可）、プロバイダー自身が運営していること（転売・共有キーは不可）、公式ページで確認できること。

---

## 🙌 コントリビューター

<!--CONTRIBUTORS:START-->
採用したすべての貢献にクレジットを付けます。ここと [CONTRIBUTORS.md](CONTRIBUTORS.md) にお名前を掲載し、コミットの共同作成者として記録します（GitHub の Contributors 一覧に表示されます）。issue でもお礼をお伝えします。データの修正もコードと同じくらい大切な貢献です。

<table>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/octo-patch"><img src="https://avatars.githubusercontent.com/u/266937838?v=4&s=80" width="64" height="64" alt="octo-patch"><br><sub><b>octo-patch</b></sub></a><br><sub title="MiniMax-M3.1-Flash in auto:reasoning routes, with a regression test, MiniMax M4 recognized as an always-thinking model">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/40">#40</a> <a href="https://github.com/nejib1/Free-LLM/issues/68">#68</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/tridev-tej"><img src="https://avatars.githubusercontent.com/u/188414140?v=4&s=80" width="64" height="64" alt="tridev-tej"><br><sub><b>tridev-tej</b></sub></a><br><sub title="--json output for status, models and providers, with a CLI test">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/43">#43</a> <a href="https://github.com/nejib1/Free-LLM/issues/45">#45</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/astocero-stack"><img src="https://avatars.githubusercontent.com/u/300149493?v=4&s=80" width="64" height="64" alt="astocero-stack"><br><sub><b>astocero-stack</b></sub></a><br><sub title="OpenCode setup guide">📖 ドキュメント</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alfa-reza"><img src="https://avatars.githubusercontent.com/u/239479281?v=4&s=80" width="64" height="64" alt="alfa-reza"><br><sub><b>alfa-reza</b></sub></a><br><sub title="Vercel AI Gateway, Kilo AI Gateway, Routeway, Api.Airforce, LLM7.io models">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/9">#9</a> <a href="https://github.com/nejib1/Free-LLM/issues/10">#10</a> <a href="https://github.com/nejib1/Free-LLM/issues/11">#11</a> <a href="https://github.com/nejib1/Free-LLM/issues/12">#12</a> <a href="https://github.com/nejib1/Free-LLM/issues/15">#15</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alexstalkingking-ai"><img src="https://avatars.githubusercontent.com/u/294624862?v=4&s=80" width="64" height="64" alt="alexstalkingking-ai"><br><sub><b>alexstalkingking-ai</b></sub></a><br><sub title="First OpenCode guide proposal">📖 ドキュメント <a href="https://github.com/nejib1/Free-LLM/issues/7">#7</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DecayingSec"><img src="https://avatars.githubusercontent.com/u/56653747?v=4&s=80" width="64" height="64" alt="DecayingSec"><br><sub><b>DecayingSec</b></sub></a><br><sub title="Nous Portal asks for a payment method">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/APT37"><img src="https://avatars.githubusercontent.com/u/175374158?v=4&s=80" width="64" height="64" alt="APT37"><br><sub><b>APT37</b></sub></a><br><sub title="Screenshots that settled the Nous Portal card question">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/yummy342"><img src="https://avatars.githubusercontent.com/u/287117562?v=4&s=80" width="64" height="64" alt="yummy342"><br><sub><b>yummy342</b></sub></a><br><sub title="FreeModel">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/20">#20</a> <a href="https://github.com/nejib1/Free-LLM/issues/21">#21</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/autoimago"><img src="https://avatars.githubusercontent.com/u/231848405?v=4&s=80" width="64" height="64" alt="autoimago"><br><sub><b>autoimago</b></sub></a><br><sub title="Dahl Inference details">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/23">#23</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/K-3-LT"><img src="https://avatars.githubusercontent.com/u/76082878?v=4&s=80" width="64" height="64" alt="K-3-LT"><br><sub><b>K-3-LT</b></sub></a><br><sub title="IteraCompute promotion terms and end date">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/26">#26</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vvvvking"><img src="https://avatars.githubusercontent.com/u/270492221?v=4&s=80" width="64" height="64" alt="vvvvking"><br><sub><b>vvvvking</b></sub></a><br><sub title="NovAI permanent free tier and models">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/28">#28</a> <a href="https://github.com/nejib1/Free-LLM/issues/32">#32</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/abdeshahi"><img src="https://avatars.githubusercontent.com/u/300836033?v=4&s=80" width="64" height="64" alt="abdeshahi"><br><sub><b>abdeshahi</b></sub></a><br><sub title="Claude Code guide: Anthropic format, ANTHROPIC_MODEL, proxy setup">📖 ドキュメント <a href="https://github.com/nejib1/Free-LLM/issues/29">#29</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/noraj"><img src="https://avatars.githubusercontent.com/u/16578570?v=4&s=80" width="64" height="64" alt="noraj"><br><sub><b>noraj</b></sub></a><br><sub title="Hetzner Inference sign-up requirements">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/30">#30</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/waylake"><img src="https://avatars.githubusercontent.com/u/101973534?v=4&s=80" width="64" height="64" alt="waylake"><br><sub><b>waylake</b></sub></a><br><sub title="Inferaft">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/33">#33</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/Volko61"><img src="https://avatars.githubusercontent.com/u/147256076?v=4&s=80" width="64" height="64" alt="Volko61"><br><sub><b>Volko61</b></sub></a><br><sub title="cheapllm.shop details">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/34">#34</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/itzosama"><img src="https://avatars.githubusercontent.com/u/55598032?v=4&s=80" width="64" height="64" alt="itzosama"><br><sub><b>itzosama</b></sub></a><br><sub title="Ollama Cloud Beam no longer free">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/35">#35</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/CarpeNecopinum"><img src="https://avatars.githubusercontent.com/u/2080713?v=4&s=80" width="64" height="64" alt="CarpeNecopinum"><br><sub><b>CarpeNecopinum</b></sub></a><br><sub title="Mistral API no longer free">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/37">#37</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JoursBleu"><img src="https://avatars.githubusercontent.com/u/22388449?v=4&s=80" width="64" height="64" alt="JoursBleu"><br><sub><b>JoursBleu</b></sub></a><br><sub title="AMD Radeon Cloud Token Factory">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/38">#38</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DoSpamu"><img src="https://avatars.githubusercontent.com/u/63198180?v=4&s=80" width="64" height="64" alt="DoSpamu"><br><sub><b>DoSpamu</b></sub></a><br><sub title="Added AMD Token Lab">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/47">#47</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/pvnpll"><img src="https://avatars.githubusercontent.com/u/279043762?v=4&s=80" width="64" height="64" alt="pvnpll"><br><sub><b>pvnpll</b></sub></a><br><sub title="SSH tunnel tip in doctor, status and dashboard, Corrected AxForge">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/46">#46</a> <a href="https://github.com/nejib1/Free-LLM/issues/50">#50</a> <a href="https://github.com/nejib1/Free-LLM/issues/67">#67</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/weare-linkrra"><img src="https://avatars.githubusercontent.com/u/355012752?v=4&s=80" width="64" height="64" alt="weare-linkrra"><br><sub><b>weare-linkrra</b></sub></a><br><sub title="Synap free tier check">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/49">#49</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/xenxenxen00"><img src="https://avatars.githubusercontent.com/u/279291135?v=4&s=80" width="64" height="64" alt="xenxenxen00"><br><sub><b>xenxenxen00</b></sub></a><br><sub title="Added UncensoredLabs, Corrected UncensoredLabs">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/58">#58</a> <a href="https://github.com/nejib1/Free-LLM/issues/95">#95</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/nontheking"><img src="https://avatars.githubusercontent.com/u/192228825?v=4&s=80" width="64" height="64" alt="nontheking"><br><sub><b>nontheking</b></sub></a><br><sub title="Corrected AMD Radeon Cloud (Token Factory), Corrected Regolo.ai">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/59">#59</a> <a href="https://github.com/nejib1/Free-LLM/issues/65">#65</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vaishnavsm"><img src="https://avatars.githubusercontent.com/u/22424769?v=4&s=80" width="64" height="64" alt="vaishnavsm"><br><sub><b>vaishnavsm</b></sub></a><br><sub title="Added Kado via free-llm.com">🔍 データ</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Pazaak"><img src="https://avatars.githubusercontent.com/u/12625721?v=4&s=80" width="64" height="64" alt="Pazaak"><br><sub><b>Pazaak</b></sub></a><br><sub title="router: retired Cloudflare models and long requests (#55), model ratings and name spellings (#101)">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/55">#55</a> <a href="https://github.com/nejib1/Free-LLM/issues/101">#101</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alichherawalla"><img src="https://avatars.githubusercontent.com/u/4958010?v=4&s=80" width="64" height="64" alt="alichherawalla"><br><sub><b>alichherawalla</b></sub></a><br><sub title="Off Grid AI Desktop in the local tools table">📖 ドキュメント <a href="https://github.com/nejib1/Free-LLM/issues/51">#51</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/ruspea"><img src="https://avatars.githubusercontent.com/u/10578506?v=4&s=80" width="64" height="64" alt="ruspea"><br><sub><b>ruspea</b></sub></a><br><sub title="Added Inpherio, Corrected Inpherio">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/63">#63</a> <a href="https://github.com/nejib1/Free-LLM/issues/70">#70</a> <a href="https://github.com/nejib1/Free-LLM/issues/82">#82</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yash24575"><img src="https://avatars.githubusercontent.com/u/294737716?v=4&s=80" width="64" height="64" alt="yash24575"><br><sub><b>yash24575</b></sub></a><br><sub title="Added AetherComputee">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/ApoorvKhanna"><img src="https://avatars.githubusercontent.com/u/2233559?v=4&s=80" width="64" height="64" alt="ApoorvKhanna"><br><sub><b>ApoorvKhanna</b></sub></a><br><sub title="Added Vaaya, Corrected Vaaya">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/69">#69</a> <a href="https://github.com/nejib1/Free-LLM/issues/84">#84</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/mihail-gribov"><img src="https://avatars.githubusercontent.com/u/133921329?v=4&s=80" width="64" height="64" alt="mihail-gribov"><br><sub><b>mihail-gribov</b></sub></a><br><sub title="Added Inola, Corrected Inola">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/73">#73</a> <a href="https://github.com/nejib1/Free-LLM/issues/77">#77</a> <a href="https://github.com/nejib1/Free-LLM/issues/106">#106</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Grexlabs"><img src="https://avatars.githubusercontent.com/u/250652374?v=4&s=80" width="64" height="64" alt="Grexlabs"><br><sub><b>Grexlabs</b></sub></a><br><sub title="Added GrexLabs">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/76">#76</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Ngnhatnam4"><img src="https://avatars.githubusercontent.com/u/147258397?v=4&s=80" width="64" height="64" alt="Ngnhatnam4"><br><sub><b>Ngnhatnam4</b></sub></a><br><sub title="Updated Google AI Studio via free-llm.com">🔍 データ</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/raullenchai"><img src="https://avatars.githubusercontent.com/u/989846?v=4&s=80" width="64" height="64" alt="raullenchai"><br><sub><b>raullenchai</b></sub></a><br><sub title="Rapid-MLX in the local tools table">📖 ドキュメント <a href="https://github.com/nejib1/Free-LLM/issues/83">#83</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/josecartro"><img src="https://avatars.githubusercontent.com/u/8457175?v=4&s=80" width="64" height="64" alt="josecartro"><br><sub><b>josecartro</b></sub></a><br><sub title="Corrected AxForge">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/66">#66</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/KhadaZane"><img src="https://avatars.githubusercontent.com/u/105927427?v=4&s=80" width="64" height="64" alt="KhadaZane"><br><sub><b>KhadaZane</b></sub></a><br><sub title="Corrected OrcaRouter">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/79">#79</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/johannoriel"><img src="https://avatars.githubusercontent.com/u/170939618?v=4&s=80" width="64" height="64" alt="johannoriel"><br><sub><b>johannoriel</b></sub></a><br><sub title="Found that install.sh was refused for curl">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/81">#81</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/laizhi066-cloud"><img src="https://avatars.githubusercontent.com/u/272087269?v=4&s=80" width="64" height="64" alt="laizhi066-cloud"><br><sub><b>laizhi066-cloud</b></sub></a><br><sub title="Added Ant Digital DTMaaS">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/86">#86</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/sinameraji"><img src="https://avatars.githubusercontent.com/u/6380359?v=4&s=80" width="64" height="64" alt="sinameraji"><br><sub><b>sinameraji</b></sub></a><br><sub title="Added dl.new">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/87">#87</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/jamg26"><img src="https://avatars.githubusercontent.com/u/44177731?v=4&s=80" width="64" height="64" alt="jamg26"><br><sub><b>jamg26</b></sub></a><br><sub title="Added OakLM, Corrected OakLM, fixed the OakLM code examples (#102)">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/89">#89</a> <a href="https://github.com/nejib1/Free-LLM/issues/99">#99</a> <a href="https://github.com/nejib1/Free-LLM/issues/102">#102</a> <a href="https://github.com/nejib1/Free-LLM/issues/107">#107</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/joachimber"><img src="https://avatars.githubusercontent.com/u/243000241?v=4&s=80" width="64" height="64" alt="joachimber"><br><sub><b>joachimber</b></sub></a><br><sub title="Added FLOPMesh">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/92">#92</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/frederik-maker"><img src="https://avatars.githubusercontent.com/u/234253016?v=4&s=80" width="64" height="64" alt="frederik-maker"><br><sub><b>frederik-maker</b></sub></a><br><sub title="Added TensorNet App">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/93">#93</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yanstd888"><img src="https://avatars.githubusercontent.com/u/259196357?v=4&s=80" width="64" height="64" alt="yanstd888"><br><sub><b>yanstd888</b></sub></a><br><sub title="Added SuperToken, Corrected SuperToken">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/94">#94</a> <a href="https://github.com/nejib1/Free-LLM/issues/104">#104</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/builditomi-founder"><img src="https://avatars.githubusercontent.com/u/361274742?v=4&s=80" width="64" height="64" alt="builditomi-founder"><br><sub><b>builditomi-founder</b></sub></a><br><sub title="Added Arka (BuildItOmi), Corrected Arka (BuildItOmi)">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/96">#96</a> <a href="https://github.com/nejib1/Free-LLM/issues/105">#105</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JaredStivala"><img src="https://avatars.githubusercontent.com/u/155894074?v=4&s=80" width="64" height="64" alt="JaredStivala"><br><sub><b>JaredStivala</b></sub></a><br><sub title="Added DropRouter">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/97">#97</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/geoff-jiang"><img src="https://avatars.githubusercontent.com/u/133423015?v=4&s=80" width="64" height="64" alt="geoff-jiang"><br><sub><b>geoff-jiang</b></sub></a><br><sub title="Router tests run on every pull request">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/91">#91</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/AntiRefusalAPI"><img src="https://avatars.githubusercontent.com/u/370373721?v=4&s=80" width="64" height="64" alt="AntiRefusalAPI"><br><sub><b>AntiRefusalAPI</b></sub></a><br><sub title="Added Anti-Refusal">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/100">#100</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/borroza"><img src="https://avatars.githubusercontent.com/u/75642601?v=4&s=80" width="64" height="64" alt="borroza"><br><sub><b>borroza</b></sub></a><br><sub title="Added NexRoute">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/103">#103</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/slammingprogramming"><img src="https://avatars.githubusercontent.com/u/137578700?v=4&s=80" width="64" height="64" alt="slammingprogramming"><br><sub><b>slammingprogramming</b></sub></a><br><sub title="AetherComputee sign-in report">🐛 報告 <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/deepa-wagent"><img src="https://avatars.githubusercontent.com/u/350852977?v=4&s=80" width="64" height="64" alt="deepa-wagent"><br><sub><b>deepa-wagent</b></sub></a><br><sub title="Added AI API">🔍 データ <a href="https://github.com/nejib1/Free-LLM/issues/108">#108</a></sub></td></tr>
</table>

**ここに名前を載せませんか？** 変わった無料枠の報告、プロバイダーの追加、ガイドの改善、または Router の [`good first issue`](https://github.com/nejib1/Free-LLM/labels/good%20first%20issue) から始めてみてください。
<!--CONTRIBUTORS:END-->

---

## リンクとサポート

- 🌐 [free-llm.com](https://free-llm.com) · 🧠 [無料モデル](https://free-llm.com/models) · 🆚 [比較](https://free-llm.com/compare) · 📚 [ガイド](https://free-llm.com/guides/) · 📰 [変更履歴](https://free-llm.com/changelog)（[RSS](https://free-llm.com/changelog-feed)）
- 🧩 [JSON カタログ](https://free-llm.com/catalog.json) · ⚡ [Router](https://free-llm.com/router) · ➕ [プロバイダーを提案](https://free-llm.com/submit) · 🏆 [殿堂](https://free-llm.com/hall-of-fame)
- 💬 質問やアイデア：[GitHub Discussions](https://github.com/nejib1/Free-LLM/discussions) · 🐛 不具合と修正：[issues](https://github.com/nejib1/Free-LLM/issues/new/choose)（[どのフォーム？](SUPPORT.md)） · 🔒 セキュリティ：[SECURITY.md](SECURITY.md) · 🤝 [行動規範](CODE_OF_CONDUCT.md)
- 🤝 このプロジェクトのスポンサーになる：[仕組みはこちら](https://free-llm.com/advertise)。スポンサー枠は必ず明示され、ランキングには一切影響しません。

このリストが役に立ったら、⭐ を付けてほかの人にも見つけやすくしてください。

[![Star History Chart](https://api.star-history.com/svg?repos=nejib1/Free-LLM&type=Date)](https://star-history.com/#nejib1/Free-LLM&Date)

**ライセンス：** MIT（[LICENSE](LICENSE) を参照）。

---

<p align="center"><sub>表はライブディレクトリから自動で再生成 — 最終更新：<!--LASTSYNC:START-->2027-01-02<!--LASTSYNC:END--></sub></p>
