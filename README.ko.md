<h1 align="center">Free-LLM — 모든 무료 LLM API를 한곳에</h1>
<!--STATS:START-->
  <p align="center"><strong>98개 제공업체의 무료 LLM 모델 610개 이상</strong> — 몇 초 만에 무료 모델을 찾고, 비교하고, 설정하세요. 무제한·프라이빗하게 쓸 수 있는 로컬/셀프호스팅 도구도 9종 제공합니다.</p>
<!--STATS:END-->

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><strong>🌐 실시간 디렉터리: free-llm.com</strong></a> ·
  <a href="https://free-llm.com/models" target="_blank" rel="noopener">무료 모델</a> ·
  <a href="https://free-llm.com/new-free-models" target="_blank" rel="noopener">이번 달 신규</a> ·
  <a href="https://free-llm.com/router" target="_blank" rel="noopener">⚡ Router</a> ·
  <a href="https://free-llm.com/integrations" target="_blank" rel="noopener">도구 연동</a> ·
  <a href="https://free-llm.com/guides" target="_blank" rel="noopener">가이드</a> ·
  <a href="https://free-llm.com/changelog" target="_blank" rel="noopener">변경 기록</a> ·
  <a href="https://free-llm.com/submit" target="_blank" rel="noopener">제공업체 제안</a>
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
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-home.webp" width="900" alt="free-llm.com: 한도, 카드 필요 여부, 매일 실측 결과를 담은 무료 LLM API 디렉터리"></a>
</p>

무료 LLM API는 매주 바뀝니다. 모델이 종료되고, 무료 플랜이 카드 등록을 요구하기 시작하고, 체험판이 조용히 끝납니다. 이 저장소는 그 모든 변화를 추적합니다. 아래 표는 모두 **[free-llm.com](https://free-llm.com) 데이터베이스에서 매일 밤 자동으로 다시 생성**되며, 각 제공업체는 공식 요금 페이지, 문서 또는 공개 모델 목록으로 확인했습니다. 여기 있는 것은 오늘 실제로 쓸 수 있는 것들입니다.

- 🔎 **찾기**: 어떤 제공업체가 어떤 모델을 어떤 한도로 무료 제공하는지
- 💳 **조건 확인**: 카드, 전화번호, 이메일이 필요한지, 아무것도 필요 없는지 모든 항목에 표시
- ⚡ **바로 사용**: Base URL, 제공업체별 실행 가능한 코드, Claude Code·Codex·Cursor·OpenCode 설정
- 🔁 **멈추지 않기**: [Free-LLM Router](#-free-llm-router-작은-무료-플랜-여러-개를-하나의-큰-플랜으로)가 모든 무료 키를 하나의 주소로 묶어 줍니다
- 🤖 **내 스택에 연결**: [15개 프레임워크 스타터](code-examples/frameworks/)(LangChain, CrewAI, Vercel AI SDK, n8n…), Claude 등 에이전트용 [Agent Skill](skills/free-llm-apis/SKILL.md), [전체 데이터 JSON](data/providers.json)
- 🧩 **바로 쓰는 앱**: [무료 AI 앱 10개](apps/), 각각 짧은 파일 하나 (PDF와 대화, 웹 리서치 에이전트, 텔레그램 봇, 코드 리뷰, YouTube 요약, 음성 메모…)
- 📡 **오늘도 작동하나**: 모든 제공업체를 매일 실제로 테스트, [STATUS.md](STATUS.md) 또는 [free-llm.com/status](https://free-llm.com/status)

> ⭐ **이 목록이 시간을 아껴 줬다면 저장소에 Star를 눌러 주세요.** 다른 개발자들이 이 목록을 찾는 방법이자, 목록을 계속 관리하는 힘이 됩니다.

<details>
<summary><strong>목차</strong></summary>

- [🚀 여기서 시작하세요: 지금 가장 좋은 무료 선택](#-여기서-시작하세요-지금-가장-좋은-무료-선택)
- [🧠 가장 많은 곳에서 제공하는 무료 모델](#-가장-많은-곳에서-제공하는-무료-모델)
- [📰 최근 변경 사항](#-최근-변경-사항)
- [⚡ Free-LLM Router: 작은 무료 플랜 여러 개를 하나의 큰 플랜으로](#-free-llm-router-작은-무료-플랜-여러-개를-하나의-큰-플랜으로)
- [빠른 시작: 30초 만에 첫 요청](#빠른-시작-30초-만에-첫-요청)
- [코딩 어시스턴트를 무료 모델로](#코딩-어시스턴트를-무료-모델로)
- [제공업체 디렉터리](#제공업체-디렉터리)
- [빠른 참조: Base URL과 API 키](#빠른-참조-base-url과-api-키)
- [정확성을 유지하는 방법](#정확성을-유지하는-방법)
- [자주 묻는 질문](#자주-묻는-질문)
- [가이드](#가이드)
- [코드 예제](#코드-예제)
- [🤖 AI 에이전트와 앱을 위해: Agent Skill과 JSON 피드](#-ai-에이전트와-앱을-위해-agent-skill과-json-피드)
- [기여하기](#기여하기)
- [🙌 기여자](#-기여자)
- [링크와 지원](#링크와-지원)

</details>

---

## 🚀 여기서 시작하세요: 지금 가장 좋은 무료 선택

어디서 시작할지 모르겠다면, 자주 쓰는 용도마다 좋은 선택을 하나씩 골랐습니다. 각 행은 실시간 데이터에서 만들어지므로, 어떤 제공업체가 더 이상 무료가 아니면 다음 야간 동기화 때 차선책으로 자동 교체됩니다.

<!--TOPPICKS:START-->
| 원하는 것 | 추천 | 무료 한도 | 무료 모델 |
|:---|:---|:---|:---|
| 종합 최고 (긴 컨텍스트, 이미지) | **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 모델별로 다름 (모델별 제한은 현재 AI Studio 내에서만 표시)<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 H…<br><sub>[자세히 →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite |
| 가장 빠른 응답 | **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 카드 불필요</sub> | ⏱️ chat 모델과 Whisper 10 RPM; 대부분 chat 모델 8K TPM<br>📅 gpt-oss / Qwen은 모델별 일 100 요청 및 일 200K tokens | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
| 키 하나로 다양한 무료 모델 | **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 분당 20 요청<br>📅 일 50 요청 ($10 충전 시 최대 1000) | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3 |
| 대형 오픈 모델 (GLM, Mistral Large, Nemotron) | **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 전화 인증</sub> | ⏱️ 약 40 RPM (모델별 상이, 미공개) | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro |
| 계정 없이 바로 사용 | **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 무료 모델에서 IP당 시간당 200회 요청 (익명 사용 허용)<br>📅 기본 무료 모델만 | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B |
| Claude Code (Anthropic 호환 엔드포인트) | **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ 약 1 요청/초 (Flash 모델)<br>📅 약 1,000 요청/일 (Flash 티어) | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| 무료 플랜 하나로 텍스트·이미지·음성 | **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 o…<br>📅 하루 10,000 neurons<br><sub>[자세히 →](https://free-llm.com/provider/cloudflare-workers-ai)</sub> | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| EU 내 호스팅 | **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ IP당 모델당 2 RPM (익명, 무료); key 사용 시 400 RPM (종량제) | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B |
| 무제한·프라이빗 (내 컴퓨터에서 실행) | **[Ollama](https://free-llm.com/provider/ollama)**<br><sub>🟢 카드 불필요</sub> | 제한 없음 (하드웨어에 따라 다름) | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B |
<!--TOPPICKS:END-->

**가입 조건 범례:** 🟢 카드 불필요 · ✉️ 이메일 가입 · 📱 전화 인증 · 💳 카드 필요 (보통 청구되지 않음)

---

## 🧠 가장 많은 곳에서 제공하는 무료 모델

같은 오픈 모델이 여러 제공업체에서 무료인 경우가 많습니다. 한 곳에서 속도 제한에 걸리거나 모델이 내려가면 다른 곳으로 바꾸면 됩니다. 🟢 = 해당 제공업체는 카드 불필요.

<!--TOPMODELS:START-->
| 모델 | 무료 제공처 | 추천 제공처 | 컨텍스트 |
|:---|:---|:---|:---|
| **[GLM 5.3 Flash](https://free-llm.com/free-models/glm-5.3-flash)** | 18곳 | [OrcaRouter](https://free-llm.com/provider/orcarouter) 🟢 · [Pollinations.ai](https://free-llm.com/provider/pollinations-ai) 🟢 · [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)<br><sub>[전체 18곳 →](https://free-llm.com/free-models/glm-5.3-flash)</sub> | 1M |
| **[DeepSeek V4.1 Flash](https://free-llm.com/free-models/deepseek-v4.1-flash)** | 16곳 | [Vaaya](https://free-llm.com/provider/vaaya) 🟢 · [dl.new](https://free-llm.com/provider/dl-new) 🟢 · [AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)<br><sub>[전체 16곳 →](https://free-llm.com/free-models/deepseek-v4.1-flash)</sub> | 1M |
| **[GPT-OSS 120B](https://free-llm.com/free-models/gpt-oss-120b)** | 16곳 | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [Vaaya](https://free-llm.com/provider/vaaya) 🟢<br><sub>[전체 16곳 →](https://free-llm.com/free-models/gpt-oss-120b)</sub> | 131K |
| **[Gemma 4 26B A4B IT](https://free-llm.com/free-models/gemma-4-26b)** | 14곳 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Google AI Studio](https://free-llm.com/provider/google-ai-studio) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢<br><sub>[전체 14곳 →](https://free-llm.com/free-models/gemma-4-26b)</sub> | 262K |
| **[GLM 5.3](https://free-llm.com/free-models/glm-5.3)** | 13곳 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [SenseNova (SenseTime)](https://free-llm.com/provider/sensenova) · [Heli](https://free-llm.com/provider/heli)<br><sub>[전체 13곳 →](https://free-llm.com/free-models/glm-5.3)</sub> | 1.05M |
| **[Gemma 4 31B IT](https://free-llm.com/free-models/gemma-4-31b)** | 13곳 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Google AI Studio](https://free-llm.com/provider/google-ai-studio) 🟢 · [Requesty](https://free-llm.com/provider/requesty) 🟢<br><sub>[전체 13곳 →](https://free-llm.com/free-models/gemma-4-31b)</sub> | 262K |
| **[Qwen3.8 27B](https://free-llm.com/free-models/qwen3.8-27b)** | 12곳 | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)<br><sub>[전체 12곳 →](https://free-llm.com/free-models/qwen3.8-27b)</sub> | 131K |
| **[DeepSeek V4.1 Flash 1214](https://free-llm.com/free-models/deepseek-v4.1-flash-1214)** | 9곳 | [OrcaRouter](https://free-llm.com/provider/orcarouter) 🟢 · [AI API](https://free-llm.com/provider/ai-api) 🟢 · [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)<br><sub>[전체 9곳 →](https://free-llm.com/free-models/deepseek-v4.1-flash-1214)</sub> | 1M |
| **[GLM 4.7 Flash](https://free-llm.com/free-models/glm-4.7-flash)** | 9곳 | [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [AI API](https://free-llm.com/provider/ai-api) 🟢 · [Z.AI (GLM)](https://free-llm.com/provider/z-ai)<br><sub>[전체 9곳 →](https://free-llm.com/free-models/glm-4.7-flash)</sub> | 131K |
| **[GPT-OSS 20B](https://free-llm.com/free-models/gpt-oss-20b)** | 7곳 | [Groq](https://free-llm.com/provider/groq-cloud) 🟢 · [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) 🟢 · [Vaaya](https://free-llm.com/provider/vaaya) 🟢<br><sub>[전체 7곳 →](https://free-llm.com/free-models/gpt-oss-20b)</sub> | 131K |
| **[Kimi K3.1 Pro](https://free-llm.com/free-models/kimi-k3.1-pro)** | 7곳 | [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim) · [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs) · [ModelScope](https://free-llm.com/provider/modelscope)<br><sub>[전체 7곳 →](https://free-llm.com/free-models/kimi-k3.1-pro)</sub> | 1M |
| **[Nemotron 3.5 Super VL](https://free-llm.com/free-models/nemotron-3.5-super-vl)** | 7곳 | [OpenRouter](https://free-llm.com/provider/openrouter) 🟢 · [Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway) 🟢 · [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)<br><sub>[전체 7곳 →](https://free-llm.com/free-models/nemotron-3.5-super-vl)</sub> | 1M |
<!--TOPMODELS:END-->

**→ 모든 무료 모델을 이름, 컨텍스트, 비전 지원으로 검색: [free-llm.com/models](https://free-llm.com/models)**

---

## 📰 최근 변경 사항

<!--WHATSNEW:START-->
- `2027-01-01` ⛔ **[DropRouter](https://free-llm.com/provider/droprouter)** — 무료 등급 종료
- `2027-01-01` ⛔ **[Runcrate](https://free-llm.com/provider/runcrate)** — 무료 등급 종료
- `2027-01-01` 🆕 **[AI API](https://free-llm.com/provider/ai-api)** — 새 무료 제공업체
- `2027-01-01` 🆕 **[UncensoredAI](https://free-llm.com/provider/uncensoredai)** — 새 무료 제공업체
- `2027-01-01` 🆕 **[OpenCSG](https://free-llm.com/provider/opencsg)** — 새 무료 제공업체
- `2027-01-01` 🆕 **[Adaption](https://free-llm.com/provider/adaption-labs)** — 새 무료 제공업체
- `2027-01-01` 🆕 **[TokenRouter](https://free-llm.com/provider/tokenrouter)** — 새 무료 제공업체
- `2026-12-31` ⛔ **[SuperToken](https://free-llm.com/provider/supertoken)** — 무료 등급 종료
- `2026-12-31` ⛔ **[Inferaft](https://free-llm.com/provider/inferaft)** — 무료 등급 종료
- `2026-12-31` 🆕 **[Reflection AI](https://free-llm.com/provider/reflection-ai)** — 새 무료 제공업체
- `2026-12-31` 🆕 **[LG EXAONE](https://free-llm.com/provider/lg-exaone)** — 새 무료 제공업체
- `2026-12-31` 🆕 **[NexRoute](https://free-llm.com/provider/nexroute)** — 새 무료 제공업체

**→ 전체 기록: [FREE-TIER-CHANGELOG.md](FREE-TIER-CHANGELOG.md) · [free-llm.com/changelog](https://free-llm.com/changelog) · [RSS](https://free-llm.com/changelog-feed)**
<!--WHATSNEW:END-->

---

## ⚡ Free-LLM Router: 작은 무료 플랜 여러 개를 하나의 큰 플랜으로

위의 제공업체들은 각자 *작은* 무료 플랜만 주고, 키와 한도도 제각각입니다. Router는 이것들을 겹쳐 쌓습니다. 앱이나 코딩 에이전트는 내 컴퓨터의 OpenAI / Anthropic 호환 주소 **하나**에만 연결하면 되고, 모든 요청은 지금 사용 가능한 무료 모델로 전달됩니다. 한 제공업체가 바쁘거나 한도를 다 쓰면 다음 제공업체가 바로 응답합니다.

```bash
irm https://free-llm.com/install.ps1 | iex        # Windows (PowerShell)
curl -fsSL https://free-llm.com/install.sh | sh    # macOS / Linux
# Node.js 설치도 관리자 권한도 필요 없음. Node.js 18+가 있다면 npm install -g github:nejib1/Free-LLM 도 가능
free-llm                                # 안내에 따라 설정한 뒤 http://localhost:4000 열기
free-llm setup claude                   # Claude Code를 무료 모델로 (codex, opencode, aider도 지원)
```

<p align="center"><a href="router/README.md"><img src="router/docs/dashboard.png" width="760" alt="Free-LLM Router dashboard"></a></p>

- **써 보는 데 가입이 필요 없습니다**: 계정도 신용카드도 필요 없고, 계정 없이 응답하는 제공업체가 있는 동안에는([free-llm.com/router](https://free-llm.com/router)에 표시) API 키 없이도 바로 동작합니다. 무료 키는 더 빠르게 해 줄 뿐입니다.
- **주소 하나로 모든 무료 키**: OpenAI, Anthropic Messages, Codex Responses, Ollama, MCP API 지원
- **자동 업데이트**: 제공업체 목록이 free-llm.com을 당일 따라가므로, 끝난 플랜은 자동으로 빠집니다
- **로컬·프라이빗**: 내 컴퓨터에서 실행되고, 키는 암호화되어 저장되며 해당 제공업체에만 전송됩니다. 계정 불필요, 원격 수집 없음, 의존성 없음

**→ [작동 방식 보기](router/README.md)** · [free-llm.com/router](https://free-llm.com/router) · [릴리스 노트](CHANGELOG.md)

---

## 빠른 시작: 30초 만에 첫 요청

대부분의 제공업체는 **OpenAI 호환 엔드포인트**를 제공하므로, Base URL과 API 키를 받는 SDK나 도구라면 그대로 쓸 수 있습니다. 이 두 값만 바꾸면 코드는 그대로입니다. 예시는 Groq(카드 불필요, 모델별 분당 10회·하루 100회)를 사용합니다. 먼저 [키를 발급](https://console.groq.com/keys)하세요.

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
    messages=[{"role": "user", "content": "속도 제한을 한 문장으로 설명해 줘."}],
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
  messages: [{ role: "user", content: "속도 제한을 한 문장으로 설명해 줘." }],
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

**제공업체 바꾸기** = `base_url`, 키, 모델 ID만 변경하면 됩니다. 세 가지 모두 [빠른 참조](#빠른-참조-base-url과-api-키)와 각 제공업체 페이지에 있습니다. HTTP `429`가 오면 무료 한도에 도달한 것입니다. 시간 창이 초기화될 때까지 기다리거나, 다른 제공업체로 전환하거나([가이드](https://free-llm.com/guides/free-llm-fallback-system)), [Router](#-free-llm-router-작은-무료-플랜-여러-개를-하나의-큰-플랜으로)에 맡기세요.

---

## 코딩 어시스턴트를 무료 모델로

| 도구 | 방법 | 가이드 |
|:---|:---|:---|
| **Claude Code** | Anthropic Messages API 필요: Anthropic 호환 엔드포인트가 있는 제공업체(OpenRouter, Z.AI, FreeInference, 로컬 Ollama), LiteLLM 프록시, 또는 `free-llm setup claude` | [`claude-code.md`](code-examples/claude-code.md) |
| **Codex CLI** | `~/.codex/config.toml`에 제공업체를 추가하고 `wire_api = "chat"` 설정 | [`codex.md`](code-examples/codex.md) |
| **Cursor** | Settings → Models → OpenAI Base URL 재정의 후 모델 ID 추가 | [`cursor.md`](code-examples/cursor.md) |
| **OpenCode** | `/connect` 또는 제공업체별 환경 변수 | [`opencode.md`](code-examples/opencode.md) |

에이전트 세션은 짧은 시간에 많은 요청을 보내므로 분당 20~30회 플랜은 금방 제한에 걸립니다. 빠른 제공업체(Groq, NVIDIA NIM)를 고르거나, Router로 부하를 분산하거나, 로컬 모델을 실행하세요.

---

## 제공업체 디렉터리

무료 접근은 세 종류로 나눴습니다. 시간이 지나면서 동작하는 방식이 전혀 다르기 때문입니다. 각 제공업체 이름은 free-llm.com 페이지로 연결되며, 모든 무료 모델, 정확한 한도, 설정 단계, 커뮤니티 메모가 있습니다.

검색, 필터, 정렬이 필요하다면 같은 데이터를 카드나 표로 보여 주는 [온라인 디렉터리](https://free-llm.com)를 이용하세요. 모든 제공업체를 매일 실제로 테스트합니다.

<p align="center">
  <a href="https://free-llm.com" target="_blank" rel="noopener"><img src="assets/free-llm-directory.webp" width="900" alt="free-llm.com provider table: sign-up, top model, free limits and live check"></a>
</p>

### ⚡ 영구 무료 플랜

속도 제한이 있는 지속적인 무료 접근. 다 써서 없어지지 않고 한도가 주기적으로 초기화됩니다.

<!--TABLE:PERMANENT:START-->
| 제공업체 · 가입 조건 | 무료 한도 | 주요 모델 |
|:---|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 모델별로 다름 (모델별 제한은 현재 AI Studio 내에서만 표시)<br>📅 Varies by model (shown in AI Studio). Free: Gemini Helium, Gemini 4 Hydrogen, Gemini 3.x Flash…<br>🗓️ 완전 무료<br><sub>[자세히 →](https://free-llm.com/provider/google-ai-studio)</sub> | Gemini 3.8 Flash, Gemini 3 Flash Preview, Gemini 3.1 Flash-Lite, Gemini 3.5 Flash-Lite |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 카드 불필요</sub> | ⏱️ chat 모델과 Whisper 10 RPM; 대부분 chat 모델 8K TPM<br>📅 gpt-oss / Qwen은 모델별 일 100 요청 및 일 200K tokens<br>🗓️ 영구 무료 | GPT-OSS 120B, Qwen3.8 27B, GPT-OSS 20B, Whisper Large v3 |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 전화 인증</sub> | ⏱️ 약 40 RPM (모델별 상이, 미공개) | GLM-5.3 Flash, Nemotron 3.5 Super VL, Kimi K3.1 Pro, Nemotron 3 Nano Omni 30B (reasoning) |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 300 requests/minute on text models, 720 on speech and images, 3,000 on embeddings<br>📅 하루 10,000 neurons<br>🗓️ 약 300,000 neurons/월 | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GLM 4.7 Flash |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 분당 20 요청<br>📅 월 1,000 API 호출 (체험 key)<br>🗓️ 월 1,000 API 호출 (체험 key, 비상업용) | Command A (111B), Command A Vision, Command A Reasoning, Command R+ (08-2024) |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ 약 1 요청/초 (Flash 모델)<br>📅 약 1,000 요청/일 (Flash 티어)<br>🗓️ 무료 티어 지속 제공, 변경 가능 | GLM-4.6V-Flash (vision), GLM-4.5-Flash, GLM-4.7-Flash |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 무료 모델에서 IP당 시간당 200회 요청 (익명 사용 허용)<br>📅 기본 무료 모델만<br>🗓️ 무료 플랜, 만료 없음 | Nemotron 3.5 Super VL, Nemotron 3.5 Lightning, LFM3 1.7B, Particle-1 |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ IP당 모델당 2 RPM (익명, 무료); key 사용 시 400 RPM (종량제)<br>🗓️ No monthly cap on anonymous access | GPT OSS 120B, Gemma 4 26B A4B, Qwen3.8 27B, GPT OSS 20B |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 전화 인증</sub> | ⏱️ 동시성은 플랫폼 부하에 따라 동적으로 제한<br>📅 200 Magicubes per day at login, +50 with a linked Alibaba Cloud account; about 0.5, 1 or 2 per…<br>🗓️ 무료, 결제 불필요<br><sub>[자세히 →](https://free-llm.com/provider/modelscope)</sub> | DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash, DeepSeek V4.1 Flash (1214), Qwen3.8 27B |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ 미공개 ("넉넉한 할당량"; 속도 제한 시 HTTP 429)<br>📅 공개된 일일 상한 없음 | DeepSeek V4 Flash, Qwen3.6 35B A3B, BGE-M3 (embeddings) |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 전화 인증</sub> | ⏱️ 무료 모델의 고정 제한, 로그인 후 콘솔에 표시<br>📅 공개 사이트에 미공개<br>🗓️ 본인 인증 후 무료 모델 사용 가능 | Qwen3.5 4B, GLM-Z1 9B, Qwen2.5 7B Instruct, GLM-4 9B 0414 |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 전화 인증</sub> | ⏱️ 무료 Flash 모델 동시성 낮음(GLM-4.7-Flash는 동시 요청 1로 보고됨) | GLM-4.7-Flash, GLM-4.5-Flash, GLM-4-Flash-250414, GLM-4.6V-Flash (vision) |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 카드 불필요</sub> | ⏱️ API 키 필요 (익명 접근 제거됨); 카드 불필요<br>📅 무료 사용량은 대시보드에서 획득한 Quest Pollen으로 지불<br>🗓️ 무료 사용량은 대시보드에서 획득한 Quest Pollen으로 지불 | GLM 5.3 Flash, GPT-OSS 20B, DeepSeek V4.1 Flash 1017, Kimi K2.6 |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 30 requests per minute<br>📅 200,000 tokens per day, shared across free models<br>🗓️ No separate monthly limit stated | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 26B, GPT-OSS 20B |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 큐 기반, 익명 요청은 최저 우선순위, 등록 사용자는 kudos로 우선순위 획득<br>📅 고정 한도 없음(자원봉사 용량) | Qwen3.8 Flash Next, L3 8B Stheno v3.2, Llama 3.2 3B Instruct |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 30 requests/min and 4 concurrent requests per key (provider-stated) | Qwen3 14B, Qwen3 32B FP8, Qwen2.5 14B Instruct |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 카드 불필요</sub> | ⏱️ 30 RPM<br>📅 500 requests/day (2026년 11월 2일 이후 생성된 계정은 약 100/day)<br>🗓️ 무료 플랜, 카드 불필요, 2개의 API keys | plugsky-micro, plugsky-lite |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ :free 모델 5 RPM<br>📅 일일 200회 요청<br>🗓️ Starter 플랜 무료, 공유 대기열 | Gemma 4 26B A4B IT ChimeraX (free), Gemma 4 26B A4B IT Darksoul (free), Gemma 4 26B A4B IT Luminous (free), Gemma 4 26B A4B IT Moonlight (free) |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ 기본 속도 제한(수치 미공개) | MiniMax M3, MiniMax M2.5, Nemotron 3 Ultra, Auto router |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ 사용자당 10 요청/분(요청 시 증량: sealion@aisingapore.org) | Qwen SEA-LION v4.5 27B Instruct, Llama SEA-LION v3.5 70B Reasoning, Qwen SEA-LION v5 27B, SEA-Guard (safety) |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ 서드파티 목록 기준 계정당 약 30 RPM(비디오 2 RPM) | Agnes 3.0 Flash, Agnes Video 2.5 Flash (video), Agnes Image 2.1 Flash (image), Agnes Image 2.5 Flash (image) |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ 초당 5회 요청, 200 RPM (텍스트 모델); OCR은 20 RPM<br>📅 공개된 일일 상한 없음 | Typhoon 2.5 30B A3B Instruct, Typhoon OCR 1.5, Typhoon ASR Realtime (speech to text) |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ Not published; can vary by account<br>🗓️ No subscription fee | DeepSeek V4.1 Flash 1214 (free), Nemotron 3 Nano Omni 30B (free) |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ 60 requests/min and 5 concurrent requests per end user<br>📅 1,000 requests per end user per UTC day<br>🗓️ $0 managed tier; workspace-level circuit breakers also apply | Kado Standard (DeepSeek-V4.1-Flash-1017) |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ Requests and tokens per minute, shown only in the console<br>🗓️ Free for a limited time (30 days' notice promised before fees) | Raon-1 Mini |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ 이메일 가입</sub> | ⏱️ 조직별, 모델별 RPM/TPM(값은 콘솔에서만 표시) | Qwen3.5 4B (free) |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 전화 인증</sub> | ⏱️ 120,000 points per rolling 5 hours<br>📅 1,200,000 points per rolling week, plus a separate Flash-Lite pool (60,000 per 5 hours, 600,00…<br><sub>[자세히 →](https://free-llm.com/provider/sensenova)</sub> | SenseNova 6.8 Flash Lite, SenseNova 6.9 Flash, DeepSeek V4.1 Flash (1214), GLM-5.3 |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 전화 인증</sub> | ⏱️ HTTP 문서에 미공개<br>📅 미공개(Lite는 무료) | Spark Lite |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 카드 필요</sub> | 📅 20,000 tokens a day<br>🗓️ 무료, 결제 불필요 | Aion 2.0, Aion 3.0 Mini, Aion 3.5 Mini |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 카드 필요</sub> | ⏱️ 표준 속도 제한 (수치 미공개)<br>📅 무료 모델만 (월간 크레딧 없음)<br>🗓️ $0 plan for the free models inside Hermes Agent | Upstage Solar Mini 4.5 |
<!--TABLE:PERMANENT:END-->

### 💰 갱신형 크레딧

매일 또는 매달 다시 채워지는 무료 할당량(크레딧, 토큰, neurons).

<!--TABLE:RENEWABLE:START-->
| 제공업체 · 가입 조건 | 무료 한도 | 주요 모델 |
|:---|:---|:---|
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 카드 불필요</sub> | 🎁 일 50 요청 ($10 충전 시 최대 1000)<br>⏱️ 분당 20 요청 | Gemma 4 26B A4B IT, Gemma 4 31B IT, GLM 5.3, Nemotron 3.5 Super VL |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ 이메일 가입</sub> | 🎁 $5/월<br>⏱️ 모델별 한도가 유료 티어보다 낮음 (초과 시 429) | GPT-OSS 120B, GLM-4.7 Flash, Nemotron 3.5 Lightning (free), Llama 3.3 70B |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 카드 불필요</sub> | 🎁 200 요청/일 (신규 조직) / 1,000/일 (유료 조직), 무료 모델 간 공유<br>⏱️ 무료 모델 20 RPM (유료 조직 60 RPM) | Gemma 4 31B IT, Nemotron 3.5 Lightning 30B A3B, Nemotron 3 Nano Omni Reasoning, NVIDIA Nemotron 3 Ultra |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 카드 불필요</sub> | 🎁 Daily budget shared by all accounts; when used up, free requests are refused until 00:00 UTC<br>⏱️ 20 requests per minute, 4 concurrent requests per account | gpt-oss-120b, Gemma 4 31B IT, DeepSeek V4.1 Flash 1214, GLM 4.7 Flash |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 카드 불필요</sub> | — | MiniMax M3, MiniMax M2.7, DeepSeek Flash, DeepSeek V4 Pro |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 카드 불필요</sub> | 🎁 50 text requests, 5 images and 3 videos per day<br>⏱️ Not published for the free tier | Gemma 4 31B IT, Qwen3.5 9B, Trinity Mini |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 카드 불필요</sub> | 🎁 Not specified<br>⏱️ Not specified | Inola Decider Mini, Inola Resolver, Inola Cordon Mini |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 카드 불필요</sub> | 🎁 20 requests and 10,000 tokens per account (60 requests and 30,000 tokens with Telegram linked)…<br>⏱️ 1 request per second per key, one request at a time<br><sub>[자세히 →](https://free-llm.com/provider/nexroute)</sub> | Granite 4.0 H Micro, BGE Base EN v1.5 |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 카드 불필요</sub> | 🎁 50 requests/day without top-up, reset at 00:00 UTC<br>⏱️ 10 RPM without top-up | GLM 5.3 Flash (Free), DeepSeek V4.1 Flash 1214 (Free) |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 카드 불필요</sub> | 🎁 No daily limit published<br>⏱️ No per-minute limit published; standard route (providers measured at 60 tok/s or more) | DeepSeek V4.1 Flash |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 카드 불필요</sub> | 🎁 200 requests/day per person (3,000/day shared by all users), resets at 00:00 UTC<br>⏱️ 6 requests/minute, 2 concurrent per person | Qwen3 14B |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ 이메일 가입</sub> | 🎁 계정당 100 요청/일 및 1M tokens/일(일부는 500 RPD, 예: glm-4.7-flash-free, coding-minimax-m3-free)<br>⏱️ 대부분의 *-free 라우트에서 계정당 5 RPM | Gemma 4 26B A4B IT (free), Gemma 4 31B IT (free), GLM 5.3 (free), GLM 4.7 Flash (free) |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ 이메일 가입</sub> | 🎁 100 requests/day per account<br>⏱️ 10 requests/minute per account | Gemma 4 26B A4B, GLM 5.3, Gemma 4 31B, Nemotron 3.5 Super VL |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ 이메일 가입</sub> | 🎁 Tier 1: 50-500 무료 모델 요청/일(모델별 상이)<br>⏱️ Tier 1(무료): 20-200 RPM | GLM 4.7 Flash (needs a $1 deposit), Mistral Small 3.2 24B, L3 8B Stheno v3.2, Manta Pro 1.0 (needs a $1 deposit) |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ 이메일 가입</sub> | 🎁 No daily quota published<br>⏱️ Free models: 10 requests/minute, 1 or 2 at a time; not published for the trial credit | DeepSeek V4.1 Flash 1214, Kimi K3.1 Pro, MiniMax M3.1 Flash, Kimi K3.1 Pro Abliterated |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ 이메일 가입</sub> | 🎁 모델별 일일 허용량(예: dated previews에서 200K tokens/일)<br>⏱️ 미공개; 계정 첫 24시간 동안 허용량 낮음 | DeepSeek V4.1 Flash, Nemotron 3.5 Super VL (free), Qwen3.8 Flash Next, Nemotron 3 Ultra 550B |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ 이메일 가입</sub> | 🎁 25 free calls a day in total<br>⏱️ Up to 20 calls/hour per model (each model shows its own limit); one free request at a time | Qwen3.5 0.8B, Qwen3.5 2B, Granite 3.3 2B, EmbeddingGemma 2 270M |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ 이메일 가입</sub> | 🎁 Large group 5 requests/day (20 after a top-up); small group 50 requests/day (1,000 after a top…<br>⏱️ Large-model group: 2 RPM; small-model group: 20 RPM<br><sub>[자세히 →](https://free-llm.com/provider/poixe-aipoixe-ai)</sub> | GPT OSS 120B, GPT OSS 20B, GPT-4o mini, GPT-4.1 mini |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ 이메일 가입</sub> | 🎁 5M tokens per day (claimed manually in the console); claude-fable-5.2 and glm-5.4 share 1M tok…<br>⏱️ 5 RPM, 5 concurrent requests<br><sub>[자세히 →](https://free-llm.com/provider/aethercomputee)</sub> | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.4, MiMo 2.6 Flash |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ 이메일 가입</sub> | 🎁 일일 60 가중 단위 (크레딧 보유 시 120), 00:00 UTC 초기화<br>⏱️ 10 RPM (크레딧 보유 시 20 RPM), 동시 요청 2개 | Nemotron 3.5 Lightning (free), Glyph Cluster (stealth), DeepSeek Flash (free), Qwen3.7 Flash |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ 이메일 가입</sub> | 🎁 계정당 50 requests/day, 무료 모델 전체 공유, 07:00 WIB 초기화<br>⏱️ 5 requests/minute(무료 모델) | Gemma 4 26B, GLM 4.7 Flash, SEA-LION 27B |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ 이메일 가입</sub> | 🎁 무료 허용량, 롤링 7일 주기로 초기화<br>⏱️ 계정당 분당 60회, 시간당 1,800회 요청 (IP당 분당 100회, 시간당 3,000회) | DeepSeek V4.1 Flash, MiMo V2.6 Flash, TH-Rudder |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ 이메일 가입</sub> | 🎁 무료 모델의 시간당/일일 요청 및 토큰 허용량(계정당 기준, 값 미공개)<br>⏱️ 계정별 상이(GET /v1/rate-limit로 확인) | Llama 3.1 8B Free, Gemma E4B Free |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ 이메일 가입</sub> | 🎁 Not published; higher if you let LG use your data for training<br>⏱️ Not published: each answer gives your limits in its headers | K-EXAONE 2.5 |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ 이메일 가입</sub> | 🎁 매일 초기화 (Flash 모델만)<br>⏱️ 일일 사용 허용량 (수량 미공개) | DeepSeek V4.1 Flash |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ 이메일 가입</sub> | 🎁 $1 무료 크레딧, 4주마다 갱신<br>⏱️ 동시 요청 1(오픈 모델), 10 요청/초(클로즈드 모델) | See provider |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 전화 인증</sub> | 🎁 일일 상한은 points(pts) 기준, 계정당; 00:00 UTC+8 초기화<br>⏱️ 계정당 20 RPM, API key당 30 RPM, IP당 120 RPM, key당 8 concurrent requests | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 전화 인증</sub> | 🎁 No daily limit published<br>⏱️ 네트워크 제한 (docs.gonkabroker.com Limits & Quotas 참조) | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 전화 인증</sub> | 🎁 사용자당 100 무료 호출/일(무료 체험 액세스 token) | GLM 5.3 Flash, DeepSeek V4 Flash 0731 |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 전화 인증</sub> | 🎁 1M tokens/day on DeepSeek V4.1 Flash, 4M on other chat models, per organization, reset at 00:0…<br>⏱️ 2.5 to 20 requests/minute depending on the model (2.5 on DeepSeek V4.1 Flash 1214)<br><sub>[자세히 →](https://free-llm.com/provider/munito-ai)</sub> | DeepSeek V4.1 Flash 1214 |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 카드 필요</sub> | 🎁 제공업체 참조<br>⏱️ 120 calls/minute per key for each kind of call; 1 concurrent call on free accounts | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma 4 26B, Qwen3.8 27B |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 카드 필요</sub> | 🎁 매월 $5 무료 크레딧(결제 수단 등록 필요)<br>⏱️ Free 플랜은 미공개(flex window에서 가장 완화됨) | GLM 5.3 Flash, GLM 5.3, Gemma 4 31B IT, Kimi K3 |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 카드 필요</sub> | 🎁 300,000 tokens/월 + 20 CUH/월<br>⏱️ 약 2 요청/초(Lite) | GPT-OSS 120B, Llama 3.3 70B Instruct, Mistral Small 3.1 24B, Granite 4 H Small |
| **[Modal](https://free-llm.com/provider/modal)**<br><sub>💳 카드 필요</sub> | 🎁 제공업체 참조<br>⏱️ No per-token quota; Starter allows up to 10 concurrent GPUs | GPT-OSS 120B, Gemma 4 26B A4B IT, Qwen3.5 9B, Qwen3.6 27B |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 카드 필요</sub> | 🎁 Daily allowance shown in your account<br>⏱️ Requests and tokens per minute, shown in the headers of each answer | Beam 1.0 |
<!--TABLE:RENEWABLE:END-->

### 🎁 1회성 체험 크레딧

가입할 때 한 번만 받는 크레딧으로, 다 쓰면 끝입니다. 결제 전에 대형 모델을 시험해 보기에 좋습니다.

<!--TABLE:TRIAL:START-->
| 제공업체 · 가입 조건 | 무료 크레딧 | 주요 모델 |
|:---|:---|:---|
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 카드 필요</sub> | 🎁 검증된 결제 수단 추가 후 $5 (30일 후 만료)<br>⌛ 30일 | GPT OSS 120B, Qwen 3.8 27B, Inkling 2 Small |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 카드 필요</sub> | 🎁 100만 tokens (+60분 오디오 전사), 모든 서버리스 모델<br>⌛ 일회성 | GPT-OSS 120B, DeepSeek V4.1 Flash (1017), DeepSeek V4.1 Flash (1214), Gemma 4 26B A4B IT |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ 이메일 가입</sub> | 🎁 $1 starter credit for new accounts<br>⌛ 일회성 | GLM 5.3 Flash, DeepSeek V4.1 Flash, GLM 5.3, Kimi K3.1 Pro |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ 이메일 가입</sub> | 🎁 ~1M tokens per model, 90 days (Singapore region; selected models, list last reduced Dec 23, 20…<br>⌛ 모델당 일회성<br><sub>[자세히 →](https://free-llm.com/provider/qwen-alibaba)</sub> | Qwen3.8 Flash, Qwen3.8 Max, Qwen4 Max, Qwen4 35B A3B |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 카드 불필요</sub> | 🎁 Trial credit at sign-up ($30 mentioned by Baseten in November 2026) | GLM 5.3 Flash, GPT OSS 120B, GLM 5.3, DeepSeek V4.1 Flash 1214 |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 카드 불필요</sub> | 🎁 10M free tokens per new API key, non-commercial use<br>⌛ One-time, per key | Jina Embeddings v5 Text Small, Jina Embeddings v5 Text Nano, Jina Embeddings v5 Omni Small, Jina Embeddings v3 |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 카드 불필요</sub> | — | GLM 5.3 Flash (Uncensored), Gemma 4 26B (Uncensored), GLM 5.3 (Uncensored), DeepSeek V4.1 Flash 1214 (Uncensored) |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 카드 불필요</sub> | 🎁 $0.20 at sign-up<br>⌛ 30일 | DeepSeek V4.1 Flash (Uncensored), DeepSeek V4.1 Flash (Uncensored Fast), GLM-5.3 (Uncensored), Kimi K3.1 Pro (Uncensored) |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 카드 불필요</sub> | 🎁 5 euros at sign-up<br>⌛ 90일 | GPT-OSS 120B, Gemma 4 31B IT, GLM-5.3, MiniMax M3.1 Flash |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 카드 불필요</sub> | 🎁 50 requests and $0.50 of usage a day<br>⌛ 10 days | GPT-OSS 120B, Gemma 4 31B IT, DeepSeek V4 Flash, Qwen3.6 27B |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 카드 불필요</sub> | 🎁 $2 at sign-up<br>⌛ 364 days | LFM3 1.7B, LFM3 VL 2B, LFM3 Omni 2B, LFM2.5 24B A2B |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 카드 불필요</sub> | 🎁 가입 시 100 무료 크레딧(약 $1, $0.01/크레딧)<br>⌛ 일회성, 이후 종량제 | Gemma 4 26B A4B IT, Qwen3.8 27B, Qwen3.5 0.8B, DiffusionGemma 26B A4B |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 카드 불필요</sub> | — | DeepSeek V4.1 Flash 1214 (Abliterated) |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 카드 불필요</sub> | 🎁 10M tokens per account, once | Arka 1.3 Max |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 카드 불필요</sub> | — | Huihui Qwen3.8 27B Abliterated |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ 이메일 가입</sub> | 🎁 5 points at sign-up<br>⌛ 30일 | GLM-5.3-Flash, DeepSeek-V4.1-Flash, Gemma-4-31B-IT, Qwen3.8-27B |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ 이메일 가입</sub> | 🎁 amount not published<br>⌛ Unused credits do not expire | GLM-5.3 Flash, Gemma 4 26B A4B, Gemma 4 31B, Qwen4 35B A3B |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ 이메일 가입</sub> | — | GLM 5.3 Flash, GLM 5.3, DeepSeek V4.1 Flash 1214, Kimi K3 |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ 이메일 가입</sub> | 🎁 200M free tokens per current model (voyage-4, code-4, rerank-3); 50M on finance and law<br>⌛ 계정당 모델당 1회 | Voyage 4 Large, Voyage 4, Voyage 4 Lite, Voyage Multimodal 3.5 |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ 이메일 가입</sub> | 🎁 $1 at sign-up | GLM 5.3 Flash, DeepSeek V4.1 Flash, Kimi K3.1 Pro, DeepSeek V4.1 Flash Uncensored |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ 이메일 가입</sub> | 🎁 Starting credit, amount not published | GLM 5.3 Flash, GPT OSS 120B, DeepSeek V4.1 Flash, Qwen 3.8 27B |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ 이메일 가입</sub> | 🎁 $2 at sign-up | Qwen SEA-LION v5 27B, Gemma SEA-LION v4 27B IT, Apertus v1.5 70B, ALIA 40B Instruct |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ 이메일 가입</sub> | 🎁 100M tokens, once per account | GLM-5.3 Flash, DeepSeek V4 Flash 0731, MiniMax M2.7 |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ 이메일 가입</sub> | 🎁 30 free API calls, once per account | GPT-4o (via Coze), Gemini 1.5 Pro (via Coze) |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ 이메일 가입</sub> | 🎁 무료 티어 할당량 접근, 결제 계정 불필요<br>⌛ 신규 Google Cloud 사용자 최대 90일 | Gemini 3.1 Pro Preview, Gemini 3 Flash Preview |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ 이메일 가입</sub> | 🎁 $2 free voucher on signup<br>⌛ 일회성 | Kimi K2.7 Code |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ 이메일 가입</sub> | 🎁 일부 모델에서 제한된 무료 실행<br>⌛ 일회성 | See provider |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 전화 인증</sub> | 🎁 30일 체험, 일일 1M tokens, 카드 불필요<br>⌛ 30일 | GPT-OSS 120B, DeepSeek V4.1 Flash, Gemma 4 31B, GLM-5.3 |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 전화 인증</sub> | 🎁 500K tokens per model, once | Doubao Seed 2.1 Pro, Doubao Seed 2.1 Turbo, Doubao Seed Evolving |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 전화 인증</sub> | 🎁 1,000 credits, once | Qwen3.6 Plus, LingDT 3.0 Flash |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 전화 인증</sub> | 🎁 가입 시 INR 100 무료 크레딧<br>⌛ One-time; credits never expire | Sarvam 105B, Sarvam 105B Conversations |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 카드 필요</sub> | 🎁 언어 모델당 1M 무료 tokens, 계정당 모델당 1회<br>⌛ 90 days after claim (promo page; the docs say 1 year); campaign announced until December 31, 2…<br><sub>[자세히 →](https://free-llm.com/provider/tencent-tokenhub)</sub> | See provider |
<!--TABLE:TRIAL:END-->

### 🖥️ 로컬 / 셀프호스팅 (무제한, 프라이빗, 영구 무료)

| 도구 | 유형 | 특징 |
|:---|:---|:---|
| [Ollama](https://ollama.com/) | CLI + API | 100개 이상 모델, GPU 가속, OpenAI 호환 엔드포인트 |
| [LM Studio](https://lmstudio.ai/) | 데스크톱 GUI | 모든 GGUF 모델 지원, 내장 모델 브라우저, 오프라인 사용 가능 |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | C/C++ 엔진 | 모든 GGUF 실행, 의존성 최소화 |
| [GPT4All](https://gpt4all.io/) | 데스크톱 앱 | CPU만으로 동작, GPU 불필요, 오픈소스 (2025년 2월 이후 새 릴리스 없음) |
| [Jan.ai](https://jan.ai/) | 데스크톱 앱 | 프라이버시 중심, 100% 오프라인 ChatGPT 대안 |
| [Off Grid AI Desktop](https://github.com/off-grid-ai/OGAD) | 데스크톱 앱 | 로컬 GGUF 모델로 채팅·이미지 생성·파일 검색, OpenAI 호환 로컬 API, 코어는 AGPL-3.0 |
| [KoboldCpp](https://github.com/LostRuins/koboldcpp) | 단일 실행 파일 | 창작·롤플레이에 최적화, GGUF 지원 |
| [llamafile](https://github.com/mozilla-ai/llamafile) | 단일 실행 파일 | 크로스 플랫폼, llama.cpp + Cosmopolitan Libc 결합 |
| [Text Generation WebUI](https://github.com/oobabooga/textgen) | Gradio UI | 높은 커스터마이징, 고급 로컬 실험용 |
| [Rapid-MLX](https://github.com/raullenchai/Rapid-MLX) | CLI + API | Apple Silicon Mac 전용(MLX), OpenAI·Anthropic 호환 엔드포인트, Apache-2.0. 기본으로 익명 사용 통계를 전송하며 `--no-telemetry`로 끌 수 있음 |
| [BentoML](https://github.com/bentoml/BentoML) | 추론 플랫폼 | 어디서든 AI/ML 모델 배포 가능, 프로덕션급 |

---

## 빠른 참조: Base URL과 API 키

현재 무료인 모든 호스팅 제공업체를 OpenAI 호환 클라이언트에 붙여 넣을 Base URL, 키 발급 페이지 직접 링크와 함께 정리했습니다. 가입이 쉬운 순서입니다.

<!--TABLE:QUICKREF:START-->
| 제공업체 · 가입 조건 · API 키 | OpenAI 호환 Base URL |
|:---|:---|
| **[Google AI Studio](https://free-llm.com/provider/google-ai-studio)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://aistudio.google.com/)</sub> | `https://generativelanguage.googleapis.com/v1beta/openai` |
| **[OpenRouter](https://free-llm.com/provider/openrouter)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://openrouter.ai/)</sub> | `https://openrouter.ai/api/v1` |
| **[Groq](https://free-llm.com/provider/groq-cloud)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://console.groq.com/)</sub> | `https://api.groq.com/openai/v1` |
| **[Cerebras](https://free-llm.com/provider/cerebras)**<br><sub>💳 카드 필요 · [🔑&nbsp;키](https://cerebras.ai/inference)</sub> | `https://api.cerebras.ai/v1` |
| **[NVIDIA NIM](https://free-llm.com/provider/nvidia-nim)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://build.nvidia.com/explore/discover)</sub> | `https://integrate.api.nvidia.com/v1` |
| **[Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://dash.cloudflare.com/)</sub> | `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1` |
| **[Cohere](https://free-llm.com/provider/cohere)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://cohere.com/)</sub> | `https://api.cohere.ai/compatibility/v1` |
| **[Z.AI (GLM)](https://free-llm.com/provider/z-ai)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://z.ai/)</sub> | `https://api.z.ai/api/paas/v4` |
| **[Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://kilo.ai/gateway)</sub> | `https://ai-gateway.kilo.ai/api/v1` |
| **[Scaleway Generative APIs](https://free-llm.com/provider/scaleway)**<br><sub>💳 카드 필요 · [🔑&nbsp;키](https://console.scaleway.com/generative-api/models)</sub> | `https://api.scaleway.ai/v1` |
| **[OVH AI Endpoints](https://free-llm.com/provider/ovh-ai)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://endpoints.ai.cloud.ovh.net/)</sub> | `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1` |
| **[Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://vercel.com/ai-gateway)</sub> | `https://ai-gateway.vercel.sh/v1` |
| **[Fireworks AI](https://free-llm.com/provider/fireworks-ai)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://fireworks.ai/)</sub> | `https://api.fireworks.ai/inference/v1` |
| **[Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://bailian.console.alibabacloud.com/)</sub> | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` |
| **[ModelScope](https://free-llm.com/provider/modelscope)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://modelscope.cn)</sub> | `https://api-inference.modelscope.cn/v1` |
| **[Requesty](https://free-llm.com/provider/requesty)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://requesty.ai/)</sub> | `https://router.requesty.ai/v1` |
| **[FreeInference](https://free-llm.com/provider/freeinference)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://freeinference.org)</sub> | `https://freeinference.org/v1` |
| **[SiliconFlow](https://free-llm.com/provider/siliconflow)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://www.siliconflow.cn/pricing)</sub> | `https://api.siliconflow.cn/v1` |
| **[Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://docs.bigmodel.cn/cn/guide/start/model-overview)</sub> | `https://open.bigmodel.cn/api/paas/v4` |
| **[AI API](https://free-llm.com/provider/ai-api)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://aiapi.network/)</sub> | `https://aiapi.network/v1` |
| **[Baseten](https://free-llm.com/provider/baseten)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://www.baseten.co/)</sub> | `https://inference.baseten.co/v1` |
| **[EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://pages.edgeone.ai/use-cases/free-llm-api)</sub> | `https://ai-gateway.edgeone.link/v1` |
| **[Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://jina.ai/embeddings/)</sub> | `https://api.jina.ai/v1` |
| **[UncensoredAI](https://free-llm.com/provider/uncensoredai)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://uncensoredai.click/)</sub> | `https://api.uncensoredai.click/v1` |
| **[BF16](https://free-llm.com/provider/bf16)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://bf16.ai/)</sub> | `https://api.bf16.ai/v1` |
| **[Infercom](https://free-llm.com/provider/infercom)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://infercom.ai)</sub> | `https://api.infercom.ai/v1` |
| **[Pollinations.ai](https://free-llm.com/provider/pollinations-ai)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://pollinations.ai)</sub> | `https://gen.pollinations.ai/v1` |
| **[Vaaya](https://free-llm.com/provider/vaaya)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://vaaya.ai/free-llm-api)</sub> | `https://vaaya.ai/api/llm/v1` |
| **[Inferbase](https://free-llm.com/provider/inferbase)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://inferbase.ai)</sub> | `https://api.inferbase.ai/v1` |
| **[Liquid AI](https://free-llm.com/provider/liquid-ai)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://www.liquid.ai/api)</sub> | `https://api.liquid.ai/openai/v1` |
| **[VLM Run Gateway](https://free-llm.com/provider/vlm-run)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://docs.vlm.run/gateway/rate-limits)</sub> | `https://gateway.vlm.run/v1/openai` |
| **[AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://aihorde.net)</sub> | `https://oai.aihorde.net/v1` |
| **[CLoD](https://free-llm.com/provider/clod)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://clod.io)</sub> | `https://api.clod.io/v1` |
| **[FLOPMesh](https://free-llm.com/provider/flopmesh)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://flopmesh.com/broker)</sub> | `https://api.flopmesh.com/v1` |
| **[Inola](https://free-llm.com/provider/inola)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://inola.ai/)</sub> | `https://api.inola.ai/v1` |
| **[NexRoute](https://free-llm.com/provider/nexroute)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://nexroute.run/)</sub> | `https://nexroute.run/v1` |
| **[OrcaRouter](https://free-llm.com/provider/orcarouter)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://www.orcarouter.ai/)</sub> | `https://api.orcarouter.ai/v1` |
| **[Plugsky](https://free-llm.com/provider/plugsky)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://plugsky.com/)</sub> | `https://api.plugsky.com/v1` |
| **[Anti-Refusal](https://free-llm.com/provider/anti-refusal)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://antirefusal.com/en/)</sub> | `https://api.antirefusal.com/v1` |
| **[Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://arka.builditomi.com/)</sub> | `https://api.builditomi.com/v1` |
| **[dl.new](https://free-llm.com/provider/dl-new)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://dl.new/)</sub> | `https://api.dl.new/v1` |
| **[TensorNet App](https://free-llm.com/provider/tensornet-app)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://api.tensornet.app/)</sub> | `https://api.tensornet.app/v1` |
| **[TrueOpen](https://free-llm.com/provider/trueopen)**<br><sub>🟢 카드 불필요 · [🔑&nbsp;키](https://platform.trueopen.ai/)</sub> | `https://llm.trueopen.ai/v1` |
| **[AIHubMix (free models)](https://free-llm.com/provider/aihubmix)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://aihubmix.com)</sub> | `https://aihubmix.com/v1` |
| **[Heli](https://free-llm.com/provider/heli)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://getheli.ru/)</sub> | `https://getheli.ru/v1` |
| **[MegaNova AI](https://free-llm.com/provider/meganova)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://docs.meganova.ai/tiers)</sub> | `https://api.meganova.ai/v1` |
| **[AMD Token Lab](https://free-llm.com/provider/amd-token-lab)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://notebooks.amd.com/tokenlab)</sub> | `https://api.tokenlab.amd.com/v1` |
| **[UncensoredLabs](https://free-llm.com/provider/uncensoredlabs)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://uncensoredlabs.dev/)</sub> | `https://uncensoredlabs.dev/v1` |
| **[Adaption](https://free-llm.com/provider/adaption-labs)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://docs.adaptionlabs.ai/inference-stacks/models/)</sub> | `https://api.prod.adaptionlabs.ai/api/v1` |
| **[OpenCSG](https://free-llm.com/provider/opencsg)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://opencsg.com/)</sub> | `https://opencsg.com/aigateway/v1` |
| **[Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://docs.voyageai.com/docs/pricing)</sub> | `https://api.voyageai.com/v1` |
| **[Hackrouter](https://free-llm.com/provider/hackrouter)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://hackrouter.ai/)</sub> | `https://api.hackrouter.ai/v1` |
| **[LLMTR](https://free-llm.com/provider/llmtr)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://llmtr.com/en/terms)</sub> | `https://llmtr.com/v1` |
| **[Inpherio](https://free-llm.com/provider/inpherio)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://inpherio.co.uk/)</sub> | `https://inpherio.co.uk/v1` |
| **[Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://poixe.com/)</sub> | `https://api.poixe.com/v1` |
| **[Routeway](https://free-llm.com/provider/routeway)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://routeway.ai/)</sub> | `https://api.routeway.ai/v1` |
| **[AetherComputee](https://free-llm.com/provider/aethercomputee)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://aethercomputee.com/)</sub> | `https://api.aethercomputee.com/v1` |
| **[Architect Inference](https://free-llm.com/provider/architect-inference)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://architect.co/inference/)</sub> | `https://router.inference.ai.exchange/v1` |
| **[BazaarLink](https://free-llm.com/provider/bazaarlink)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://bazaarlink.ai/free)</sub> | `https://api.bazaarlink.ai/v1` |
| **[LLM.kiwi](https://free-llm.com/provider/llm-kiwi)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://llm.kiwi/pricing)</sub> | `https://api.llm.kiwi/v1` |
| **[Public AI](https://free-llm.com/provider/public-ai)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://platform.publicai.co/docs)</sub> | `https://api.publicai.co/v1` |
| **[SEA-LION API](https://free-llm.com/provider/sea-lion)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://docs.sea-lion.ai/guides/inferencing/api)</sub> | `https://api.sea-lion.ai/v1` |
| **[Agnes AI](https://free-llm.com/provider/agnes-ai)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://agnes-ai.com)</sub> | `https://apihub.agnes-ai.com/v1` |
| **[Dahl Inference](https://free-llm.com/provider/dahl-inference)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://inference.dahl.global/)</sub> | `https://inference.dahl.global/v1` |
| **[Kiosapi.id](https://free-llm.com/provider/kiosapi)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://kiosapi.id/pricing)</sub> | `https://api.kiosapi.id/v1` |
| **[OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://opentyphoon.ai)</sub> | `https://api.opentyphoon.ai/v1` |
| **[Token Harbor](https://free-llm.com/provider/token-harbor)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://tokenharbor.ai)</sub> | `https://tokenharbor.ai/v1` |
| **[Coze](https://free-llm.com/provider/coze)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://www.coze.com/)</sub> | `https://api.coze.com/v1` |
| **[Google Vertex AI express mode (Gemini Enterprise Agent Platform)](https://free-llm.com/provider/vertex-ai-express)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview)</sub> | <sub>자체 API 전용 — [설정 가이드](https://free-llm.com/provider/vertex-ai-express)</sub> |
| **[SimpleLLM](https://free-llm.com/provider/simplellm)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://simplellm.eu/docs/)</sub> | `https://api.simplellm.eu/v1` |
| **[TokenRouter](https://free-llm.com/provider/tokenrouter)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://tokenrouter.com/models)</sub> | `https://api.tokenrouter.com/v1` |
| **[HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://www.hpc-ai.com/model-apis)</sub> | `https://api.hpc-ai.com/inference/v1` |
| **[Kado](https://free-llm.com/provider/kado)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://kado.so/)</sub> | `https://api.kado.so/v1` |
| **[KRAFTON Raon](https://free-llm.com/provider/krafton-raon)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://raon.krafton.ai/en/)</sub> | `https://raon-api.krafton.ai/v1` |
| **[LG EXAONE](https://free-llm.com/provider/lg-exaone)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://docs.exaone.ai/en)</sub> | `https://api.exaone.ai/v1` |
| **[Mixlayer](https://free-llm.com/provider/mixlayer)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://docs.mixlayer.com/credits-and-limits)</sub> | `https://models.mixlayer.ai/v1` |
| **[Zro (MoonMath)](https://free-llm.com/provider/zro)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://zro.moonmath.ai)</sub> | `https://zro.moonmath.ai/v1` |
| **[Bytez](https://free-llm.com/provider/bytez)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://docs.bytez.com/model-api/docs/billing)</sub> | `https://api.bytez.com/models/v2/openai/v1` |
| **[Replicate](https://free-llm.com/provider/replicate)**<br><sub>✉️ 이메일 가입 · [🔑&nbsp;키](https://replicate.com/)</sub> | <sub>자체 API 전용 — [설정 가이드](https://free-llm.com/provider/replicate)</sub> |
| **[Regolo.ai](https://free-llm.com/provider/regolo-ai)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://regolo.ai)</sub> | `https://api.regolo.ai/v1` |
| **[AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://developer.amd.com.cn/radeon/tokenfactory)</sub> | `https://developer.amd.com.cn/radeon/api/v1` |
| **[SenseNova (SenseTime)](https://free-llm.com/provider/sensenova)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://www.sensenova.cn/token-plan)</sub> | `https://token.sensenova.cn/v1` |
| **[Gonka Broker](https://free-llm.com/provider/gonka-broker)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://gonkabroker.com)</sub> | `https://proxy.gonkabroker.com/v1` |
| **[Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://www.volcengine.com/product/ark)</sub> | `https://ark.cn-beijing.volces.com/api/v3` |
| **[Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://maas.antdigital.com/)</sub> | `https://maas-api.antdigital.com/v1` |
| **[Moark (Gitee AI)](https://free-llm.com/provider/moark)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://moark.com/docs/FAQ)</sub> | `https://api.moark.com/v1` |
| **[Sarvam AI](https://free-llm.com/provider/sarvam-ai)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://www.sarvam.ai/api-pricing)</sub> | `https://api.sarvam.ai/v1` |
| **[iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://www.xfyun.cn/doc/spark/HTTP调用文档.html)</sub> | `https://spark-api-open.xf-yun.com/v1` |
| **[Munito AI](https://free-llm.com/provider/munito-ai)**<br><sub>📱 전화 인증 · [🔑&nbsp;키](https://munito.ai)</sub> | `https://api.munito.ai/inference/v1` |
| **[AxForge](https://free-llm.com/provider/axforge)**<br><sub>💳 카드 필요 · [🔑&nbsp;키](https://axforge.ai/)</sub> | `https://api.axforge.ai/v1` |
| **[Sail Research](https://free-llm.com/provider/sail-research)**<br><sub>💳 카드 필요 · [🔑&nbsp;키](https://docs.sailresearch.com/pricing)</sub> | `https://api.sailresearch.com/v1` |
| **[IBM watsonx.ai (Lite plan)](https://free-llm.com/provider/ibm-watsonx)**<br><sub>💳 카드 필요 · [🔑&nbsp;키](https://www.ibm.com/products/watsonx-ai/pricing)</sub> | <sub>자체 API 전용 — [설정 가이드](https://free-llm.com/provider/ibm-watsonx)</sub> |
| **[Aion Labs](https://free-llm.com/provider/aion-labs)**<br><sub>💳 카드 필요 · [🔑&nbsp;키](https://www.aionlabs.ai/pricing/)</sub> | `https://api.aionlabs.ai/v1` |
| **[Nous Portal](https://free-llm.com/provider/nous-portal)**<br><sub>💳 카드 필요 · [🔑&nbsp;키](https://portal.nousresearch.com)</sub> | `https://inference-api.nousresearch.com/v1` |
| **[Reflection AI](https://free-llm.com/provider/reflection-ai)**<br><sub>💳 카드 필요 · [🔑&nbsp;키](https://platform.reflection.ai/)</sub> | `https://api.reflection.ai/openai/v1` |
| **[Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub)**<br><sub>💳 카드 필요 · [🔑&nbsp;키](https://www.tencentcloud.com/act/pro/tokenhub)</sub> | `https://tokenhub-intl.tencentcloudmaas.com/v1` |
<!--TABLE:QUICKREF:END-->

---

## 정확성을 유지하는 방법

- **공식 출처만.** 등록 전에 무료 플랜을 제공업체의 공식 요금 페이지, 문서 또는 공개 `/v1/models` 목록에서 확인합니다. 제3자 목록이나 블로그 글은 근거로 쓰지 않습니다.
- **매일 밤 재생성.** 이 README의 표, [무료 플랜 변경 기록](FREE-TIER-CHANGELOG.md), Router의 카탈로그 스냅샷은 free-llm.com 데이터베이스에서 매일 다시 생성됩니다. 표를 직접 고쳐도 덮어쓰이므로 수정은 데이터에 반영해야 합니다.
- **조용히 사라지지 않습니다.** 모델이나 제공업체가 무료가 아니게 되면 삭제하지 않고, 날짜와 함께 [변경 기록](https://free-llm.com/changelog)([RSS](https://free-llm.com/changelog-feed))에 표시합니다.
- **독자가 정확성을 지켜 줍니다.** 많은 변경은 무료 플랜 종료를 발견한 사용자의 제보에서 나옵니다. 발견하면 공식 페이지 링크와 함께 [수정을 제보](https://github.com/nejib1/Free-LLM/issues/new/choose)하거나 제공업체 페이지의 신고 버튼을 사용하세요.
- **키 풀은 싣지 않습니다.** 다른 회사 모델 접근권을 재판매하거나 공유하는 서비스("무료 Claude/GPT 키")는 절대 등록하지 않습니다.
- **공식 엔드포인트와 본인의 무료 키만.** 리버스 엔지니어링한 웹 버전, 다른 도구의 무료 플랜 위장, "스타를 눌러야 잠금 해제" 같은 것은 없습니다. 모든 모델에 보내야 할 정확한 API ID를 적었습니다.

---

## 자주 묻는 질문

<details>
<summary><strong>정말 무료인가요?</strong></summary>

네, 한도 안에서요. 여기서 "무료"는 돈을 내지 않고 실제로 API를 호출할 수 있다는 뜻입니다. 속도 제한이 있는 무료 플랜, 갱신형 할당량, 또는 가입 시 1회성 크레딧입니다. 무제한인 것은 없으며 제공업체마다 한도를 표시했습니다. 진짜 무제한은 Ollama 같은 로컬 도구뿐인데, 내 하드웨어에서 돌리기 때문입니다.
</details>

<details>
<summary><strong>신용카드가 필요한가요?</strong></summary>

대부분의 제공업체는 필요 없습니다. 각 항목에 🟢 카드 불필요, ✉️ 이메일 가입, 📱 전화 인증, 💳 카드 필요 중 하나를 표시했습니다. 청구되지 않더라도 무료 플랜을 열기 위해 카드 등록이 필요한 경우가 있으며, 그런 제공업체는 명확히 표시되어 있습니다.
</details>

<details>
<summary><strong>무엇부터 시작해야 하나요?</strong></summary>

대부분에게는 [Google AI Studio](https://free-llm.com/provider/google-ai-studio)(Gemini, 긴 컨텍스트, 이미지), [Groq](https://free-llm.com/provider/groq-cloud)(속도), [OpenRouter](https://free-llm.com/provider/openrouter)(키 하나로 다양한 무료 모델)를 권합니다. 셋 다 카드가 필요 없습니다. 다른 용도는 [여기서 시작하세요](#-여기서-시작하세요-지금-가장-좋은-무료-선택)를 보세요.
</details>

<details>
<summary><strong>프로덕션이나 상업적 용도로 써도 되나요?</strong></summary>

제공업체마다 다릅니다. 평가용이나 비상업용으로 한정된 무료 플랜도 있고(예: Cohere 체험 키), 일부 게이트웨이의 무료 모델은 프롬프트를 학습에 쓸 수 있습니다. 본격적으로 쓰기 전에 약관을 읽고 대안을 준비하세요. 무료 플랜은 예고 없이 바뀔 수 있습니다.
</details>

<details>
<summary><strong>프롬프트는 비공개로 보호되나요?</strong></summary>

항상 그렇지는 않습니다. 일부 무료 모델, 특히 애그리게이터의 모델은 입력을 기록하거나 학습에 사용할 수 있습니다. 제공업체의 데이터 정책을 확인하고, 기밀이나 개인 정보는 무료 엔드포인트에 보내지 마세요. 프라이버시가 중요하다면 로컬 모델을 사용하세요.
</details>

<details>
<summary><strong>한도에 도달하면 어떻게 되나요?</strong></summary>

시간 창(제공업체에 따라 분·일·월 단위)이 초기화될 때까지 API가 HTTP `429 Too Many Requests`를 반환합니다. 백오프 재시도, 같은 모델을 제공하는 다른 제공업체로 전환, 또는 [Free-LLM Router](#-free-llm-router-작은-무료-플랜-여러-개를-하나의-큰-플랜으로) 사용으로 계속 운영할 수 있습니다.
</details>

<details>
<summary><strong>기계가 읽을 수 있는 버전이 있나요?</strong></summary>

네. [free-llm.com/catalog.json](https://free-llm.com/catalog.json)에 모든 무료 제공업체와 모델이 Base URL, 한도와 함께 있습니다. Router도 이것을 사용하며, 누구나 쓸 수 있습니다.
</details>

---

## 가이드

[free-llm.com/guides](https://free-llm.com/guides/)의 상세 가이드(영어)로, 같은 데이터로 최신 상태를 유지합니다.

| 시작하기 | 코딩 | 더 알아보기 |
|:---|:---|:---|
| [2027년 최고의 무료 LLM API](https://free-llm.com/guides/best-free-llm-apis-2027) | [Claude Code 무료로 쓰기](https://free-llm.com/guides/claude-code-free) | [속도 제한 없이: 폴백 체인](https://free-llm.com/guides/free-llm-fallback-system) |
| [무료 LLM API 완벽 가이드](https://free-llm.com/guides/ultimate-free-llm-api-guide) | [코딩에 가장 좋은 무료 LLM](https://free-llm.com/guides/best-free-llm-for-coding) | [무료 LLM API 속도 제한 비교](https://free-llm.com/guides/free-llm-api-rate-limits) |
| [무료 Gemini API 키: 한도와 설정](https://free-llm.com/guides/free-gemini-api-key-setup) | [API로 DeepSeek 무료 사용](https://free-llm.com/guides/free-deepseek-api) | [이미지를 읽는 무료 LLM API](https://free-llm.com/guides/free-vision-llm-apis) |
| [Gemini vs ChatGPT 무료 플랜](https://free-llm.com/guides/gemini-vs-chatgpt-free) | [OpenRouter 사용법](https://free-llm.com/guides/how-to-use-openrouter) | [OpenRouter 대안](https://free-llm.com/guides/openrouter-alternatives) |
| [2026년 최고의 무료 LLM API](https://free-llm.com/guides/best-free-llm-apis-2026) | [무료 임베딩 API](https://free-llm.com/guides/free-embeddings-api) | [Ollama로 로컬 LLM](https://free-llm.com/guides/local-llm-ollama-guide) |

📰 월간 리포트: [2026년 12월 변경 사항](https://free-llm.com/guides/free-llm-apis-december-2026-what-changed) · [2026년 11월](https://free-llm.com/guides/free-llm-apis-november-2026-what-changed) · [2026년 결산](https://free-llm.com/guides/free-llm-apis-2026-year-in-review)

---

## 코드 예제

[`code-examples/`](code-examples/)에는 제공업체별 폴더가 있으며, `python.py`, `javascript.js`, `curl.sh`와 무료 모델을 정리한 README가 들어 있습니다. 키만 넣으면 바로 실행됩니다.

**코딩 어시스턴트별:** [Claude Code](code-examples/claude-code.md) · [Cursor](code-examples/cursor.md) · [Codex CLI](code-examples/codex.md) · [OpenCode](code-examples/opencode.md)

**프레임워크별:** [LangChain](code-examples/frameworks/langchain-python.md) · [LangChain.js](code-examples/frameworks/langchain-js.md) · [LlamaIndex](code-examples/frameworks/llamaindex.md) · [CrewAI](code-examples/frameworks/crewai.md) · [Pydantic AI](code-examples/frameworks/pydantic-ai.md) · [OpenAI Agents SDK](code-examples/frameworks/openai-agents-sdk.md) · [Vercel AI SDK](code-examples/frameworks/vercel-ai-sdk.md) · [LiteLLM](code-examples/frameworks/litellm.md) · [Agno](code-examples/frameworks/agno.md) · [smolagents](code-examples/frameworks/smolagents.md) · [DSPy](code-examples/frameworks/dspy.md) · [Google ADK](code-examples/frameworks/google-adk.md) · [n8n](code-examples/frameworks/n8n.md) · [Dify](code-examples/frameworks/dify.md) · [Open WebUI](code-examples/frameworks/open-webui.md) (영어)

<!--CODEEX:PROVIDERS:START-->
**제공업체별 (94개):** [Adaption](code-examples/adaption-labs) · [AetherComputee](code-examples/aethercomputee) · [Agnes AI](code-examples/agnes-ai) · [AI Horde (OpenAI-compatible front)](code-examples/ai-horde) · [AIHubMix (free models)](code-examples/aihubmix) · [Aion Labs](code-examples/aion-labs) · [AMD Radeon Cloud (Token Factory)](code-examples/amd-radeon-cloud-china) · [AMD Token Lab](code-examples/amd-token-lab) · [Ant Digital DTMaaS](code-examples/ant-digital-dtmaas) · [Anti-Refusal](code-examples/anti-refusal) · [Architect Inference](code-examples/architect-inference) · [Arka (BuildItOmi)](code-examples/arka-builditomi) · [AxForge](code-examples/axforge) · [Baichuan AI](code-examples/baichuan) · [Baseten](code-examples/baseten) · [BazaarLink](code-examples/bazaarlink) · [BF16](code-examples/bf16) · [Bytez](code-examples/bytez) · [Cerebras](code-examples/cerebras) · [CLoD](code-examples/clod) · [Cloudflare Workers AI](code-examples/cloudflare-workers-ai) · [Cohere](code-examples/cohere) · [Coze](code-examples/coze) · [Dahl Inference](code-examples/dahl-inference) · [dl.new](code-examples/dl-new) · [EdgeOne Makers Models](code-examples/edgeone-makers) · [Fireworks AI](code-examples/fireworks-ai) · [FLOPMesh](code-examples/flopmesh) · [FreeInference](code-examples/freeinference) · [Gonka Broker](code-examples/gonka-broker) · [Google AI Studio](code-examples/google-ai-studio) · [Google Vertex AI express mode (Gemini Enterprise Agent Platform)](code-examples/vertex-ai-express) · [Groq](code-examples/groq-cloud) · [Hackrouter](code-examples/hackrouter) · [Heli](code-examples/heli) · [HPC-AI Model APIs](code-examples/hpc-ai) · [IBM watsonx.ai (Lite plan)](code-examples/ibm-watsonx) · [iFlytek Spark Lite](code-examples/iflytek-spark) · [Inferbase](code-examples/inferbase) · [Infercom](code-examples/infercom) · [Inola](code-examples/inola) · [Inpherio](code-examples/inpherio) · [Jina AI (Embeddings / Reader API)](code-examples/jina-ai) · [Kado](code-examples/kado) · [Kilo AI Gateway](code-examples/kilo-gateway) · [Kiosapi.id](code-examples/kiosapi) · [KRAFTON Raon](code-examples/krafton-raon) · [LG EXAONE](code-examples/lg-exaone) · [Liquid AI](code-examples/liquid-ai) · [LLM.kiwi](code-examples/llm-kiwi) · [LLMTR](code-examples/llmtr) · [MegaNova AI](code-examples/meganova) · [Mixlayer](code-examples/mixlayer) · [Moark (Gitee AI)](code-examples/moark) · [ModelScope](code-examples/modelscope) · [Munito AI](code-examples/munito-ai) · [NexRoute](code-examples/nexroute) · [Nous Portal](code-examples/nous-portal) · [NVIDIA NIM](code-examples/nvidia-nim) · [OpenRouter](code-examples/openrouter) · [OpenTyphoon (Typhoon API)](code-examples/opentyphoon) · [OrcaRouter](code-examples/orcarouter) · [OVH AI Endpoints](code-examples/ovh-ai) · [Plugsky](code-examples/plugsky) · [Poixe AI](code-examples/poixe-aipoixe-ai) · [Pollinations.ai](code-examples/pollinations-ai) · [Public AI](code-examples/public-ai) · [Qwen (Alibaba)](code-examples/qwen-alibaba) · [Reflection AI](code-examples/reflection-ai) · [Regolo.ai](code-examples/regolo-ai) · [Replicate](code-examples/replicate) · [Requesty](code-examples/requesty) · [Routeway](code-examples/routeway) · [Sail Research](code-examples/sail-research) · [Sarvam AI](code-examples/sarvam-ai) · [Scaleway Generative APIs](code-examples/scaleway) · [SEA-LION API](code-examples/sea-lion) · [SenseNova (SenseTime)](code-examples/sensenova) · [SiliconFlow](code-examples/siliconflow) · [SimpleLLM](code-examples/simplellm) · [Tencent Cloud TokenHub](code-examples/tencent-tokenhub) · [TensorNet App](code-examples/tensornet-app) · [Token Harbor](code-examples/token-harbor) · [TokenRouter](code-examples/tokenrouter) · [TrueOpen](code-examples/trueopen) · [UncensoredLabs](code-examples/uncensoredlabs) · [Vaaya](code-examples/vaaya) · [Vercel AI Gateway](code-examples/vercel-ai-gateway) · [VLM Run Gateway](code-examples/vlm-run) · [Volcengine Ark (ByteDance Doubao)](code-examples/volcengine-ark) · [Voyage AI (embeddings & rerankers)](code-examples/voyage-ai) · [Z.AI (GLM)](code-examples/z-ai) · [Zhipu BigModel (China)](code-examples/zhipu-bigmodel) · [Zro (MoonMath)](code-examples/zro)
<!--CODEEX:PROVIDERS:END-->

**로컬 / 셀프호스팅:** [BentoML](code-examples/bentoml) · [GPT4All](code-examples/gpt4all) · [Jan.ai](code-examples/jan-ai) · [KoboldCpp](code-examples/koboldcpp) · [llama.cpp](code-examples/llama-cpp) · [llamafile](code-examples/llamafile) · [LM Studio](code-examples/lm-studio) · [Ollama](code-examples/ollama) · [Text Gen WebUI](code-examples/text-generation-webui)

<details>
<summary><strong>저장소 구조</strong></summary>

```
Free-LLM/
├── README.md                  ← English
├── README.zh-CN.md            ← 简体中文
├── README.zh-TW.md            ← 繁體中文
├── README.ja.md               ← 日本語
├── README.ko.md               ← 한국어 (현재 페이지)
├── FREE-TIER-CHANGELOG.md     ← 무료 플랜의 시작과 종료를 날짜별로 기록
├── code-examples/             ← 바로 실행되는 코드 (제공업체별·도구별)
├── data/providers.json        ← 전체 데이터 JSON(MIT), 매일 밤 재생성
├── skills/free-llm-apis/      ← Claude 등 에이전트용 Agent Skill
├── apps/                      ← 무료 AI 앱 10개, 각각 짧은 파일 하나
├── STATUS.md                  ← 모든 제공업체의 일일 실측 결과
├── router/                    ← Free-LLM Router (소스, 테스트, 문서)
├── package.json · Dockerfile  ← Router 설치·실행
├── CHANGELOG.md               ← Router 릴리스 노트
├── CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md · SUPPORT.md
└── LICENSE                    ← MIT
```
</details>

---

## 🤖 AI 에이전트와 앱을 위해: Agent Skill과 JSON 피드

**Agent Skill.** [`skills/free-llm-apis/SKILL.md`](skills/free-llm-apis/SKILL.md)를 넣으면 Claude Code, Claude Desktop 등 Skill을 읽는 에이전트가 무료 제공업체를 고를 수 있습니다(Base URL, 한도, 가입 조건, 모델 ID). 이 페이지와 같은 데이터로 매일 밤 다시 생성됩니다.

```bash
mkdir -p ~/.claude/skills/free-llm-apis
curl -fsSL https://raw.githubusercontent.com/nejib1/Free-LLM/main/skills/free-llm-apis/SKILL.md -o ~/.claude/skills/free-llm-apis/SKILL.md
```

**JSON 피드.** 모든 제공업체와 무료 모델(`base_url`, 한도, 가입 조건, 모델 ID), MIT 라이선스:

| 출처 | URL |
|:---|:---|
| 실시간 | `https://free-llm.com/catalog.json` |
| CDN(매일) | `https://cdn.jsdelivr.net/gh/nejib1/Free-LLM@main/data/providers.json` |
| 중국 본토용 미러 | `https://cdn.jsdmirror.com/gh/nejib1/Free-LLM@main/data/providers.json` |

---

## 기여하기

가장 유용한 기여는 수정 제보입니다. 무료 플랜은 혼자서는 따라갈 수 없을 만큼 빨리 바뀌니까요.

1. **틀리거나 오래된 정보를 발견했나요?** 제공업체 공식 페이지 링크와 함께 [데이터 수정을 제보](https://github.com/nejib1/Free-LLM/issues/new/choose)해 주세요. PR로 표를 직접 고쳐도 됩니다. 표는 매일 밤 다시 생성되므로 내용을 데이터베이스에 반영하고 공동 작성자로 크레딧을 드립니다.
2. **빠진 제공업체가 있나요?** [제안 양식](https://free-llm.com/submit)이나 "Add a provider" 이슈 양식을 사용하세요. 서비스 제공자가 직접 제안하는 것도 환영합니다(그렇다고 밝혀 주세요).
3. **아직 다루지 않는 도구 설정이 있나요?** [`code-examples/`](code-examples/)와 Router에 대한 PR을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요.

**등록 기준:** 실제 무료 API 접근(무료 플랜, 갱신형 할당량 또는 명확히 표시된 체험 크레딧), 공개적으로 이용 가능(대기자 명단이나 비공개 베타 제외), 제공업체가 직접 운영(재판매·공유 키 제외), 공식 페이지로 확인 가능.

---

## 🙌 기여자

<!--CONTRIBUTORS:START-->
채택된 모든 기여에는 크레딧을 드립니다. 이곳과 [CONTRIBUTORS.md](CONTRIBUTORS.md)에 이름이 실리고, 커밋의 공동 작성자로 기록되며(GitHub Contributors 목록에 표시됩니다), 이슈에서 감사 인사를 받습니다. 데이터 수정도 코드만큼 중요한 기여입니다.

<table>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/octo-patch"><img src="https://avatars.githubusercontent.com/u/266937838?v=4&s=80" width="64" height="64" alt="octo-patch"><br><sub><b>octo-patch</b></sub></a><br><sub title="MiniMax-M3.1-Flash in auto:reasoning routes, with a regression test, MiniMax M4 recognized as an always-thinking model">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/40">#40</a> <a href="https://github.com/nejib1/Free-LLM/issues/68">#68</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/tridev-tej"><img src="https://avatars.githubusercontent.com/u/188414140?v=4&s=80" width="64" height="64" alt="tridev-tej"><br><sub><b>tridev-tej</b></sub></a><br><sub title="--json output for status, models and providers, with a CLI test">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/43">#43</a> <a href="https://github.com/nejib1/Free-LLM/issues/45">#45</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/astocero-stack"><img src="https://avatars.githubusercontent.com/u/300149493?v=4&s=80" width="64" height="64" alt="astocero-stack"><br><sub><b>astocero-stack</b></sub></a><br><sub title="OpenCode setup guide">📖 문서</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alfa-reza"><img src="https://avatars.githubusercontent.com/u/239479281?v=4&s=80" width="64" height="64" alt="alfa-reza"><br><sub><b>alfa-reza</b></sub></a><br><sub title="Vercel AI Gateway, Kilo AI Gateway, Routeway, Api.Airforce, LLM7.io models">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/9">#9</a> <a href="https://github.com/nejib1/Free-LLM/issues/10">#10</a> <a href="https://github.com/nejib1/Free-LLM/issues/11">#11</a> <a href="https://github.com/nejib1/Free-LLM/issues/12">#12</a> <a href="https://github.com/nejib1/Free-LLM/issues/15">#15</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alexstalkingking-ai"><img src="https://avatars.githubusercontent.com/u/294624862?v=4&s=80" width="64" height="64" alt="alexstalkingking-ai"><br><sub><b>alexstalkingking-ai</b></sub></a><br><sub title="First OpenCode guide proposal">📖 문서 <a href="https://github.com/nejib1/Free-LLM/issues/7">#7</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DecayingSec"><img src="https://avatars.githubusercontent.com/u/56653747?v=4&s=80" width="64" height="64" alt="DecayingSec"><br><sub><b>DecayingSec</b></sub></a><br><sub title="Nous Portal asks for a payment method">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/APT37"><img src="https://avatars.githubusercontent.com/u/175374158?v=4&s=80" width="64" height="64" alt="APT37"><br><sub><b>APT37</b></sub></a><br><sub title="Screenshots that settled the Nous Portal card question">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/17">#17</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/yummy342"><img src="https://avatars.githubusercontent.com/u/287117562?v=4&s=80" width="64" height="64" alt="yummy342"><br><sub><b>yummy342</b></sub></a><br><sub title="FreeModel">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/20">#20</a> <a href="https://github.com/nejib1/Free-LLM/issues/21">#21</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/autoimago"><img src="https://avatars.githubusercontent.com/u/231848405?v=4&s=80" width="64" height="64" alt="autoimago"><br><sub><b>autoimago</b></sub></a><br><sub title="Dahl Inference details">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/23">#23</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/K-3-LT"><img src="https://avatars.githubusercontent.com/u/76082878?v=4&s=80" width="64" height="64" alt="K-3-LT"><br><sub><b>K-3-LT</b></sub></a><br><sub title="IteraCompute promotion terms and end date">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/26">#26</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vvvvking"><img src="https://avatars.githubusercontent.com/u/270492221?v=4&s=80" width="64" height="64" alt="vvvvking"><br><sub><b>vvvvking</b></sub></a><br><sub title="NovAI permanent free tier and models">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/28">#28</a> <a href="https://github.com/nejib1/Free-LLM/issues/32">#32</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/abdeshahi"><img src="https://avatars.githubusercontent.com/u/300836033?v=4&s=80" width="64" height="64" alt="abdeshahi"><br><sub><b>abdeshahi</b></sub></a><br><sub title="Claude Code guide: Anthropic format, ANTHROPIC_MODEL, proxy setup">📖 문서 <a href="https://github.com/nejib1/Free-LLM/issues/29">#29</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/noraj"><img src="https://avatars.githubusercontent.com/u/16578570?v=4&s=80" width="64" height="64" alt="noraj"><br><sub><b>noraj</b></sub></a><br><sub title="Hetzner Inference sign-up requirements">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/30">#30</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/waylake"><img src="https://avatars.githubusercontent.com/u/101973534?v=4&s=80" width="64" height="64" alt="waylake"><br><sub><b>waylake</b></sub></a><br><sub title="Inferaft">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/33">#33</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/Volko61"><img src="https://avatars.githubusercontent.com/u/147256076?v=4&s=80" width="64" height="64" alt="Volko61"><br><sub><b>Volko61</b></sub></a><br><sub title="cheapllm.shop details">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/34">#34</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/itzosama"><img src="https://avatars.githubusercontent.com/u/55598032?v=4&s=80" width="64" height="64" alt="itzosama"><br><sub><b>itzosama</b></sub></a><br><sub title="Ollama Cloud Beam no longer free">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/35">#35</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/CarpeNecopinum"><img src="https://avatars.githubusercontent.com/u/2080713?v=4&s=80" width="64" height="64" alt="CarpeNecopinum"><br><sub><b>CarpeNecopinum</b></sub></a><br><sub title="Mistral API no longer free">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/37">#37</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JoursBleu"><img src="https://avatars.githubusercontent.com/u/22388449?v=4&s=80" width="64" height="64" alt="JoursBleu"><br><sub><b>JoursBleu</b></sub></a><br><sub title="AMD Radeon Cloud Token Factory">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/38">#38</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/DoSpamu"><img src="https://avatars.githubusercontent.com/u/63198180?v=4&s=80" width="64" height="64" alt="DoSpamu"><br><sub><b>DoSpamu</b></sub></a><br><sub title="Added AMD Token Lab">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/47">#47</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/pvnpll"><img src="https://avatars.githubusercontent.com/u/279043762?v=4&s=80" width="64" height="64" alt="pvnpll"><br><sub><b>pvnpll</b></sub></a><br><sub title="SSH tunnel tip in doctor, status and dashboard, Corrected AxForge">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/46">#46</a> <a href="https://github.com/nejib1/Free-LLM/issues/50">#50</a> <a href="https://github.com/nejib1/Free-LLM/issues/67">#67</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/weare-linkrra"><img src="https://avatars.githubusercontent.com/u/355012752?v=4&s=80" width="64" height="64" alt="weare-linkrra"><br><sub><b>weare-linkrra</b></sub></a><br><sub title="Synap free tier check">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/49">#49</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/xenxenxen00"><img src="https://avatars.githubusercontent.com/u/279291135?v=4&s=80" width="64" height="64" alt="xenxenxen00"><br><sub><b>xenxenxen00</b></sub></a><br><sub title="Added UncensoredLabs, Corrected UncensoredLabs">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/58">#58</a> <a href="https://github.com/nejib1/Free-LLM/issues/95">#95</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/nontheking"><img src="https://avatars.githubusercontent.com/u/192228825?v=4&s=80" width="64" height="64" alt="nontheking"><br><sub><b>nontheking</b></sub></a><br><sub title="Corrected AMD Radeon Cloud (Token Factory), Corrected Regolo.ai">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/59">#59</a> <a href="https://github.com/nejib1/Free-LLM/issues/65">#65</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/vaishnavsm"><img src="https://avatars.githubusercontent.com/u/22424769?v=4&s=80" width="64" height="64" alt="vaishnavsm"><br><sub><b>vaishnavsm</b></sub></a><br><sub title="Added Kado via free-llm.com">🔍 데이터</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Pazaak"><img src="https://avatars.githubusercontent.com/u/12625721?v=4&s=80" width="64" height="64" alt="Pazaak"><br><sub><b>Pazaak</b></sub></a><br><sub title="router: retired Cloudflare models and long requests (#55), model ratings and name spellings (#101)">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/55">#55</a> <a href="https://github.com/nejib1/Free-LLM/issues/101">#101</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/alichherawalla"><img src="https://avatars.githubusercontent.com/u/4958010?v=4&s=80" width="64" height="64" alt="alichherawalla"><br><sub><b>alichherawalla</b></sub></a><br><sub title="Off Grid AI Desktop in the local tools table">📖 문서 <a href="https://github.com/nejib1/Free-LLM/issues/51">#51</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/ruspea"><img src="https://avatars.githubusercontent.com/u/10578506?v=4&s=80" width="64" height="64" alt="ruspea"><br><sub><b>ruspea</b></sub></a><br><sub title="Added Inpherio, Corrected Inpherio">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/63">#63</a> <a href="https://github.com/nejib1/Free-LLM/issues/70">#70</a> <a href="https://github.com/nejib1/Free-LLM/issues/82">#82</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yash24575"><img src="https://avatars.githubusercontent.com/u/294737716?v=4&s=80" width="64" height="64" alt="yash24575"><br><sub><b>yash24575</b></sub></a><br><sub title="Added AetherComputee">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/ApoorvKhanna"><img src="https://avatars.githubusercontent.com/u/2233559?v=4&s=80" width="64" height="64" alt="ApoorvKhanna"><br><sub><b>ApoorvKhanna</b></sub></a><br><sub title="Added Vaaya, Corrected Vaaya">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/69">#69</a> <a href="https://github.com/nejib1/Free-LLM/issues/84">#84</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/mihail-gribov"><img src="https://avatars.githubusercontent.com/u/133921329?v=4&s=80" width="64" height="64" alt="mihail-gribov"><br><sub><b>mihail-gribov</b></sub></a><br><sub title="Added Inola, Corrected Inola">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/73">#73</a> <a href="https://github.com/nejib1/Free-LLM/issues/77">#77</a> <a href="https://github.com/nejib1/Free-LLM/issues/106">#106</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Grexlabs"><img src="https://avatars.githubusercontent.com/u/250652374?v=4&s=80" width="64" height="64" alt="Grexlabs"><br><sub><b>Grexlabs</b></sub></a><br><sub title="Added GrexLabs">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/76">#76</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/Ngnhatnam4"><img src="https://avatars.githubusercontent.com/u/147258397?v=4&s=80" width="64" height="64" alt="Ngnhatnam4"><br><sub><b>Ngnhatnam4</b></sub></a><br><sub title="Updated Google AI Studio via free-llm.com">🔍 데이터</sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/raullenchai"><img src="https://avatars.githubusercontent.com/u/989846?v=4&s=80" width="64" height="64" alt="raullenchai"><br><sub><b>raullenchai</b></sub></a><br><sub title="Rapid-MLX in the local tools table">📖 문서 <a href="https://github.com/nejib1/Free-LLM/issues/83">#83</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/josecartro"><img src="https://avatars.githubusercontent.com/u/8457175?v=4&s=80" width="64" height="64" alt="josecartro"><br><sub><b>josecartro</b></sub></a><br><sub title="Corrected AxForge">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/66">#66</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/KhadaZane"><img src="https://avatars.githubusercontent.com/u/105927427?v=4&s=80" width="64" height="64" alt="KhadaZane"><br><sub><b>KhadaZane</b></sub></a><br><sub title="Corrected OrcaRouter">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/79">#79</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/johannoriel"><img src="https://avatars.githubusercontent.com/u/170939618?v=4&s=80" width="64" height="64" alt="johannoriel"><br><sub><b>johannoriel</b></sub></a><br><sub title="Found that install.sh was refused for curl">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/81">#81</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/laizhi066-cloud"><img src="https://avatars.githubusercontent.com/u/272087269?v=4&s=80" width="64" height="64" alt="laizhi066-cloud"><br><sub><b>laizhi066-cloud</b></sub></a><br><sub title="Added Ant Digital DTMaaS">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/86">#86</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/sinameraji"><img src="https://avatars.githubusercontent.com/u/6380359?v=4&s=80" width="64" height="64" alt="sinameraji"><br><sub><b>sinameraji</b></sub></a><br><sub title="Added dl.new">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/87">#87</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/jamg26"><img src="https://avatars.githubusercontent.com/u/44177731?v=4&s=80" width="64" height="64" alt="jamg26"><br><sub><b>jamg26</b></sub></a><br><sub title="Added OakLM, Corrected OakLM, fixed the OakLM code examples (#102)">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/89">#89</a> <a href="https://github.com/nejib1/Free-LLM/issues/99">#99</a> <a href="https://github.com/nejib1/Free-LLM/issues/102">#102</a> <a href="https://github.com/nejib1/Free-LLM/issues/107">#107</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/joachimber"><img src="https://avatars.githubusercontent.com/u/243000241?v=4&s=80" width="64" height="64" alt="joachimber"><br><sub><b>joachimber</b></sub></a><br><sub title="Added FLOPMesh">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/92">#92</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/frederik-maker"><img src="https://avatars.githubusercontent.com/u/234253016?v=4&s=80" width="64" height="64" alt="frederik-maker"><br><sub><b>frederik-maker</b></sub></a><br><sub title="Added TensorNet App">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/93">#93</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/yanstd888"><img src="https://avatars.githubusercontent.com/u/259196357?v=4&s=80" width="64" height="64" alt="yanstd888"><br><sub><b>yanstd888</b></sub></a><br><sub title="Added SuperToken, Corrected SuperToken">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/94">#94</a> <a href="https://github.com/nejib1/Free-LLM/issues/104">#104</a></sub></td></tr>
  <tr><td align="center" valign="top" width="14%"><a href="https://github.com/builditomi-founder"><img src="https://avatars.githubusercontent.com/u/361274742?v=4&s=80" width="64" height="64" alt="builditomi-founder"><br><sub><b>builditomi-founder</b></sub></a><br><sub title="Added Arka (BuildItOmi), Corrected Arka (BuildItOmi)">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/96">#96</a> <a href="https://github.com/nejib1/Free-LLM/issues/105">#105</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/JaredStivala"><img src="https://avatars.githubusercontent.com/u/155894074?v=4&s=80" width="64" height="64" alt="JaredStivala"><br><sub><b>JaredStivala</b></sub></a><br><sub title="Added DropRouter">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/97">#97</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/geoff-jiang"><img src="https://avatars.githubusercontent.com/u/133423015?v=4&s=80" width="64" height="64" alt="geoff-jiang"><br><sub><b>geoff-jiang</b></sub></a><br><sub title="Router tests run on every pull request">⚡ Router <a href="https://github.com/nejib1/Free-LLM/issues/91">#91</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/AntiRefusalAPI"><img src="https://avatars.githubusercontent.com/u/370373721?v=4&s=80" width="64" height="64" alt="AntiRefusalAPI"><br><sub><b>AntiRefusalAPI</b></sub></a><br><sub title="Added Anti-Refusal">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/100">#100</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/borroza"><img src="https://avatars.githubusercontent.com/u/75642601?v=4&s=80" width="64" height="64" alt="borroza"><br><sub><b>borroza</b></sub></a><br><sub title="Added NexRoute">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/103">#103</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/slammingprogramming"><img src="https://avatars.githubusercontent.com/u/137578700?v=4&s=80" width="64" height="64" alt="slammingprogramming"><br><sub><b>slammingprogramming</b></sub></a><br><sub title="AetherComputee sign-in report">🐛 제보 <a href="https://github.com/nejib1/Free-LLM/issues/64">#64</a></sub></td><td align="center" valign="top" width="14%"><a href="https://github.com/deepa-wagent"><img src="https://avatars.githubusercontent.com/u/350852977?v=4&s=80" width="64" height="64" alt="deepa-wagent"><br><sub><b>deepa-wagent</b></sub></a><br><sub title="Added AI API">🔍 데이터 <a href="https://github.com/nejib1/Free-LLM/issues/108">#108</a></sub></td></tr>
</table>

**여기에 이름을 올리고 싶나요?** 바뀐 무료 플랜 제보, 제공업체 추가, 가이드 개선, 또는 Router의 [`good first issue`](https://github.com/nejib1/Free-LLM/labels/good%20first%20issue)부터 시작해 보세요.
<!--CONTRIBUTORS:END-->

---

## 링크와 지원

- 🌐 [free-llm.com](https://free-llm.com) · 🧠 [무료 모델](https://free-llm.com/models) · 🆚 [비교](https://free-llm.com/compare) · 📚 [가이드](https://free-llm.com/guides/) · 📰 [변경 기록](https://free-llm.com/changelog) ([RSS](https://free-llm.com/changelog-feed))
- 🧩 [JSON 카탈로그](https://free-llm.com/catalog.json) · ⚡ [Router](https://free-llm.com/router) · ➕ [제공업체 제안](https://free-llm.com/submit) · 🏆 [명예의 전당](https://free-llm.com/hall-of-fame)
- 💬 질문과 아이디어: [GitHub Discussions](https://github.com/nejib1/Free-LLM/discussions) · 🐛 버그와 수정: [이슈](https://github.com/nejib1/Free-LLM/issues/new/choose) ([어떤 양식?](SUPPORT.md)) · 🔒 보안: [SECURITY.md](SECURITY.md) · 🤝 [행동 강령](CODE_OF_CONDUCT.md)
- 🤝 프로젝트 후원: [안내 보기](https://free-llm.com/advertise). 후원 자리는 항상 표시되며 순위에는 영향을 주지 않습니다.

이 목록이 시간을 아껴 줬다면 ⭐를 눌러 다른 사람도 찾을 수 있게 해 주세요.

[![Star History Chart](https://api.star-history.com/svg?repos=nejib1/Free-LLM&type=Date)](https://star-history.com/#nejib1/Free-LLM&Date)

**라이선스:** MIT, [LICENSE](LICENSE) 참고.

---

<p align="center"><sub>표는 실시간 디렉터리에서 자동으로 다시 생성됩니다 — 마지막 업데이트: <!--LASTSYNC:START-->2027-01-02<!--LASTSYNC:END--></sub></p>
