# Free LLM API status

Checked every day by [free-llm.com](https://free-llm.com/status). Last run: **2026-12-24 02:30 UTC**. Live page: <https://free-llm.com/status> · JSON: <https://free-llm.com/status.json>

- **Live test** = a real chat request ("Reply with OK") sent with a free-tier key, or with no key at all where the provider allows it. Proves the free tier answers today. **4 of 4** passed.
- **Endpoint check** = `GET /models` without a key. Proves the API is online (a 401 "asks for a key" counts as online) and, when the model list is public, that the models we list still exist. It does not prove the free tier. **76 of 76** online.

| Provider | Check | Today | 30-day uptime | Latency | Notes |
|---|---|---|---|---|---|
| [Google AI Studio](https://free-llm.com/provider/google-ai-studio) | Live test | 🟢 Free tier answered | 100% (25 d) | 595 ms | Answered a real request (`gemini-3.1-flash-lite`) |
| [Groq](https://free-llm.com/provider/groq-cloud) | Live test | 🟢 Free tier answered | 100% (25 d) | 153 ms | Answered a real request (`openai/gpt-oss-20b`) |
| [Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway) | Live test | 🟢 Free tier answered | 100% (25 d) | 872 ms | Answered a real request (`kilo-auto/free`) |
| [OpenRouter](https://free-llm.com/provider/openrouter) | Live test | 🟢 Free tier answered | 100% (25 d) | 575 ms | Answered a real request (`nvidia/nemotron-3.5-lightning:free`) |
| [AetherComputee](https://free-llm.com/provider/aethercomputee) | Endpoint | 🟢 API online | 100% (17 d) | 519 ms | Public model list: all 5 listed models present |
| [Agnes AI](https://free-llm.com/provider/agnes-ai) | Endpoint | 🟢 API online | 100% (25 d) | 255 ms | API online (asks for a key) |
| [AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde) | Endpoint | 🟢 API online | 100% (25 d) | 14118 ms | Public model list: 1 of 2 listed models not found (koboldcpp/Llama-3.2-1B-Instruct) |
| [AIHubMix (free models)](https://free-llm.com/provider/aihubmix) | Endpoint | 🟢 API online | 100% (25 d) | 209 ms | Public model list: all 9 listed models present |
| [Aion Labs](https://free-llm.com/provider/aion-labs) | Endpoint | 🟢 API online | 100% (25 d) | 250 ms | Public model list: all 3 listed models present |
| [AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china) | Endpoint | 🟢 API online | 100% (25 d) | 756 ms | API online (asks for a key) |
| [AMD Token Lab](https://free-llm.com/provider/amd-token-lab) | Endpoint | 🟢 API online | 100% (25 d) | 296 ms | API online (asks for a key) |
| [Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas) | Endpoint | 🟢 API online | 100% (2 d) | 2365 ms | API online (asks for a key) |
| [Architect Inference](https://free-llm.com/provider/architect-inference) | Endpoint | 🟢 API online | 100% (13 d) | 537 ms | Public model list: all 5 listed models present |
| [AxForge](https://free-llm.com/provider/axforge) | Endpoint | 🟢 API online | 100% (25 d) | 204 ms | API online (asks for a key) |
| [Baichuan AI](https://free-llm.com/provider/baichuan) | Endpoint | 🟢 API online | 100% (25 d) | 1252 ms | API online (asks for a key) |
| [Baseten](https://free-llm.com/provider/baseten) | Endpoint | 🟢 API online | 100% (25 d) | 141 ms | API online (asks for a key) |
| [BazaarLink](https://free-llm.com/provider/bazaarlink) | Endpoint | 🟢 API online | 100% (25 d) | 1607 ms | Public model list: all 5 listed models present |
| [BF16](https://free-llm.com/provider/bf16) | Endpoint | 🟢 API online | 100% (15 d) | 589 ms | Public model list: all 6 listed models present |
| [Bytez](https://free-llm.com/provider/bytez) | Endpoint | 🟢 API online | 100% (25 d) | 193 ms | API online (asks for a key) |
| [Cerebras](https://free-llm.com/provider/cerebras) | Endpoint | 🟢 API online | 100% (25 d) | 173 ms | API online (asks for a key) |
| [CheapLLM](https://free-llm.com/provider/cheapllm) | Endpoint | 🟢 API online | 100% (25 d) | 95 ms | Public model list: all 1 listed models present |
| [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) | Endpoint | 🟢 API online | 100% (25 d) | 313 ms | API online (asks for a key) |
| [Cohere](https://free-llm.com/provider/cohere) | Endpoint | 🟢 API online | 100% (25 d) | 206 ms | API online (asks for a key) |
| [Dahl Inference](https://free-llm.com/provider/dahl-inference) | Endpoint | 🟢 API online | 100% (25 d) | 109 ms | Public model list: all 3 listed models present |
| [dl.new](https://free-llm.com/provider/dl-new) | Endpoint | 🟢 API online | 100% (1 d) | 252 ms | API online (asks for a key) |
| [Fireworks AI](https://free-llm.com/provider/fireworks-ai) | Endpoint | 🟢 API online | 100% (25 d) | 99 ms | API online (asks for a key) |
| [FreeInference](https://free-llm.com/provider/freeinference) | Endpoint | 🟢 API online | 100% (25 d) | 428 ms | Public model list: all 3 listed models present |
| [Friendli AI](https://free-llm.com/provider/friendli-ai) | Endpoint | 🟢 API online | 100% (25 d) | 318 ms | API online (HTTP 404) |
| [Gonka Broker](https://free-llm.com/provider/gonka-broker) | Endpoint | 🟢 API online | 100% (25 d) | 122 ms | Public model list: all 3 listed models present |
| [Hackrouter](https://free-llm.com/provider/hackrouter) | Endpoint | 🟢 API online | 100% (4 d) | 206 ms | Public model list: all 7 listed models present |
| [HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai) | Endpoint | 🟢 API online | 100% (25 d) | 789 ms | API online (asks for a key) |
| [iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark) | Endpoint | 🟢 API online | 100% (25 d) | 511 ms | API online (asks for a key) |
| [Inferaft](https://free-llm.com/provider/inferaft) | Endpoint | 🟢 API online | 100% (3 d) | 398 ms | API online (asks for a key) |
| [Inferbase](https://free-llm.com/provider/inferbase) | Endpoint | 🟢 API online | 100% (25 d) | 267 ms | Public model list: all 4 listed models present |
| [Inola](https://free-llm.com/provider/inola) | Endpoint | 🟢 API online | 100% (13 d) | 129 ms | API online (HTTP 404) |
| [Inpherio](https://free-llm.com/provider/inpherio) | Endpoint | 🟢 API online | 100% (18 d) | 159 ms | Public model list: all 6 listed models present |
| [Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai) | Endpoint | 🟢 API online | 100% (25 d) | 216 ms | Public model list: 5 of 5 listed models not found (jina-embeddings-v5-text-small, jina-embeddings-v5-text-nano, jina-embeddings-v5-omni-small) |
| [Kado](https://free-llm.com/provider/kado) | Endpoint | 🟢 API online | 100% (20 d) | 695 ms | Public model list: all 1 listed models present |
| [Kiosapi.id](https://free-llm.com/provider/kiosapi) | Endpoint | 🟢 API online | 100% (25 d) | 119 ms | Public model list: all 3 listed models present |
| [LLM.kiwi](https://free-llm.com/provider/llm-kiwi) | Endpoint | 🟢 API online | 84% (25 d) | 129 ms | Public model list: all 5 listed models present |
| [LLMTR](https://free-llm.com/provider/llmtr) | Endpoint | 🟢 API online | 100% (25 d) | 551 ms | Public model list: 1 of 10 listed models not found (qwen/qwen3.8-27b-free) |
| [MegaNova AI](https://free-llm.com/provider/meganova) | Endpoint | 🟢 API online | 100% (25 d) | 628 ms | Public model list: all 12 listed models present |
| [Mixlayer](https://free-llm.com/provider/mixlayer) | Endpoint | 🟢 API online | 100% (25 d) | 459 ms | Public model list: all 1 listed models present |
| [Moark (Gitee AI)](https://free-llm.com/provider/moark) | Endpoint | 🟢 API online | 100% (25 d) | 1933 ms | Public model list: all 3 listed models present |
| [ModelScope](https://free-llm.com/provider/modelscope) | Endpoint | 🟢 API online | 100% (25 d) | 663 ms | Public model list: all 21 listed models present |
| [NLP Cloud](https://free-llm.com/provider/nlp-cloud) | Endpoint | 🟢 API online | 100% (25 d) | 182 ms | API online (HTTP 404) |
| [Nous Portal](https://free-llm.com/provider/nous-portal) | Endpoint | 🟢 API online | 100% (25 d) | 267 ms | Public model list: all 1 listed models present |
| [Novita AI](https://free-llm.com/provider/novita-ai) | Endpoint | 🟢 API online | 100% (25 d) | 578 ms | Public model list: all 2 listed models present |
| [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim) | Endpoint | 🟢 API online | 100% (25 d) | 110 ms | Public model list: all 16 listed models present |
| [OakLM](https://free-llm.com/provider/oaklm) | Endpoint | 🟢 API online | 100% (1 d) | 137 ms | API online (asks for a key) |
| [OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon) | Endpoint | 🟢 API online | 100% (25 d) | 401 ms | API online (public model list) |
| [OrcaRouter](https://free-llm.com/provider/orcarouter) | Endpoint | 🟢 API online | 100% (25 d) | 276 ms | Public model list: all 2 listed models present |
| [OVH AI Endpoints](https://free-llm.com/provider/ovh-ai) | Endpoint | 🟢 API online | 100% (25 d) | 84 ms | Public model list: all 29 listed models present |
| [Plugsky](https://free-llm.com/provider/plugsky) | Endpoint | 🟢 API online | 100% (25 d) | 134 ms | Public model list: all 2 listed models present |
| [Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai) | Endpoint | 🟢 API online | 100% (5 d) | 114 ms | Public model list: 7 of 7 listed models not found (gpt-4o-mini:free, gpt-4.1-mini:free, gpt-4.1-nano:free) |
| [Pollinations.ai](https://free-llm.com/provider/pollinations-ai) | Endpoint | 🟢 API online | 100% (25 d) | 106 ms | Public model list: all 5 listed models present |
| [Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba) | Endpoint | 🟢 API online | 100% (25 d) | 529 ms | API online (asks for a key) |
| [Regolo.ai](https://free-llm.com/provider/regolo-ai) | Endpoint | 🟢 API online | 100% (25 d) | 141 ms | Public model list: all 6 listed models present |
| [Requesty](https://free-llm.com/provider/requesty) | Endpoint | 🟢 API online | 100% (25 d) | 191 ms | Public model list: all 4 listed models present |
| [Routeway](https://free-llm.com/provider/routeway) | Endpoint | 🟢 API online | 100% (25 d) | 115 ms | Public model list: all 6 listed models present |
| [Runcrate (free inference)](https://free-llm.com/provider/runcrate) | Endpoint | 🟢 API online | 100% (25 d) | 249 ms | Public model list: all 2 listed models present |
| [Sail Research](https://free-llm.com/provider/sail-research) | Endpoint | 🟢 API online | 100% (25 d) | 524 ms | API online (asks for a key) |
| [Sarvam AI](https://free-llm.com/provider/sarvam-ai) | Endpoint | 🟢 API online | 100% (25 d) | 331 ms | Public model list: all 2 listed models present |
| [Scaleway Generative APIs](https://free-llm.com/provider/scaleway) | Endpoint | 🟢 API online | 100% (25 d) | 77 ms | API online (asks for a key) |
| [SEA-LION API](https://free-llm.com/provider/sea-lion) | Endpoint | 🟢 API online | 100% (25 d) | 1704 ms | API online (asks for a key) |
| [SenseNova (SenseTime)](https://free-llm.com/provider/sensenova) | Endpoint | 🟢 API online | 100% (25 d) | 679 ms | API online (asks for a key) |
| [SiliconFlow](https://free-llm.com/provider/siliconflow) | Endpoint | 🟢 API online | 100% (25 d) | 845 ms | API online (asks for a key) |
| [SimpleLLM](https://free-llm.com/provider/simplellm) | Endpoint | 🟢 API online | 100% (25 d) | 97 ms | API online (asks for a key) |
| [Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub) | Endpoint | 🟢 API online | 100% (25 d) | 477 ms | API online (asks for a key) |
| [Token Harbor](https://free-llm.com/provider/token-harbor) | Endpoint | 🟢 API online | 100% (25 d) | 223 ms | API online (asks for a key) |
| [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs) | Endpoint | 🟢 API online | 100% (20 d) | 288 ms | Public model list: all 9 listed models present |
| [Upstage](https://free-llm.com/provider/upstage) | Endpoint | 🟢 API online | 100% (25 d) | 755 ms | API online (asks for a key) |
| [Vaaya](https://free-llm.com/provider/vaaya) | Endpoint | 🟢 API online | 100% (13 d) | 140 ms | Public model list: all 5 listed models present |
| [Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway) | Endpoint | 🟢 API online | 100% (25 d) | 103 ms | Public model list: all 11 listed models present |
| [VLM Run Gateway](https://free-llm.com/provider/vlm-run) | Endpoint | 🟢 API online | 100% (25 d) | 314 ms | Public model list: all 4 listed models present |
| [Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark) | Endpoint | 🟢 API online | 100% (25 d) | 655 ms | API online (asks for a key) |
| [Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai) | Endpoint | 🟢 API online | 100% (25 d) | 234 ms | API online (HTTP 404) |
| [Z.AI (GLM)](https://free-llm.com/provider/z-ai) | Endpoint | 🟢 API online | 100% (25 d) | 228 ms | API online (asks for a key) |
| [Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel) | Endpoint | 🟢 API online | 100% (25 d) | 451 ms | API online (asks for a key) |
| [Zro (MoonMath)](https://free-llm.com/provider/zro) | Endpoint | 🟢 API online | 100% (25 d) | 121 ms | API online (asks for a key) |

Local runtimes (Ollama, LM Studio…) run on your machine and are not checked. Found a provider that no longer works? [Open an issue](https://github.com/nejib1/Free-LLM/issues).
