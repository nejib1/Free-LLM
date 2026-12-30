# Free LLM API status

Checked every day by [free-llm.com](https://free-llm.com/status). Last run: **2026-12-30 02:31 UTC**. Live page: <https://free-llm.com/status> · JSON: <https://free-llm.com/status.json>

- **Live test** = a real chat request ("Reply with OK") sent with a free-tier key, or with no key at all where the provider allows it. Proves the free tier answers today. **4 of 4** passed.
- **Endpoint check** = `GET /models` without a key. Proves the API is online (a 401 "asks for a key" counts as online) and, when the model list is public, that the models we list still exist. It does not prove the free tier. **83 of 84** online.

| Provider | Check | Today | 30-day uptime | Latency | Notes |
|---|---|---|---|---|---|
| [Google AI Studio](https://free-llm.com/provider/google-ai-studio) | Live test | 🟢 Free tier answered | 100% (30 d) | 431 ms | Answered a real request (`gemini-3.1-flash-lite`) |
| [Groq](https://free-llm.com/provider/groq-cloud) | Live test | 🟢 Free tier answered | 96.7% (30 d) | 143 ms | Answered a real request (`openai/gpt-oss-20b`) |
| [Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway) | Live test | 🟢 Free tier answered | 100% (30 d) | 916 ms | Answered a real request (`kilo-auto/free`) |
| [OpenRouter](https://free-llm.com/provider/openrouter) | Live test | 🟢 Free tier answered | 100% (30 d) | 775 ms | Answered a real request (`nvidia/nemotron-3-ultra-550b-a55b:free`) |
| [OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon) | Endpoint | 🔴 Down | 96.7% (30 d) | 25002 ms | Operation timed out after 25001 milliseconds with 0 bytes received |
| [AetherComputee](https://free-llm.com/provider/aethercomputee) | Endpoint | 🟢 API online | 100% (23 d) | 654 ms | Public model list: all 5 listed models present |
| [Agnes AI](https://free-llm.com/provider/agnes-ai) | Endpoint | 🟢 API online | 100% (30 d) | 243 ms | Public model list: all 4 listed models present |
| [AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde) | Endpoint | 🟢 API online | 100% (30 d) | 1204 ms | Public model list: all 3 listed models present |
| [AIHubMix (free models)](https://free-llm.com/provider/aihubmix) | Endpoint | 🟢 API online | 100% (30 d) | 245 ms | Public model list: all 14 listed models present |
| [Aion Labs](https://free-llm.com/provider/aion-labs) | Endpoint | 🟢 API online | 100% (30 d) | 299 ms | Public model list: all 3 listed models present |
| [AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china) | Endpoint | 🟢 API online | 100% (30 d) | 769 ms | API online (asks for a key) |
| [AMD Token Lab](https://free-llm.com/provider/amd-token-lab) | Endpoint | 🟢 API online | 100% (30 d) | 291 ms | API online (asks for a key) |
| [Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas) | Endpoint | 🟢 API online | 100% (8 d) | 4231 ms | API online (asks for a key) |
| [Architect Inference](https://free-llm.com/provider/architect-inference) | Endpoint | 🟢 API online | 100% (19 d) | 474 ms | Public model list: all 5 listed models present |
| [Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi) | Endpoint | 🟢 API online | 100% (4 d) | 284 ms | API online (asks for a key) |
| [AxForge](https://free-llm.com/provider/axforge) | Endpoint | 🟢 API online | 100% (30 d) | 265 ms | API online (asks for a key) |
| [Baichuan AI](https://free-llm.com/provider/baichuan) | Endpoint | 🟢 API online | 100% (30 d) | 965 ms | API online (asks for a key) |
| [Baseten](https://free-llm.com/provider/baseten) | Endpoint | 🟢 API online | 100% (30 d) | 140 ms | API online (asks for a key) |
| [BazaarLink](https://free-llm.com/provider/bazaarlink) | Endpoint | 🟢 API online | 100% (30 d) | 1891 ms | Public model list: all 5 listed models present |
| [BF16](https://free-llm.com/provider/bf16) | Endpoint | 🟢 API online | 100% (21 d) | 559 ms | Public model list: all 6 listed models present |
| [Bytez](https://free-llm.com/provider/bytez) | Endpoint | 🟢 API online | 100% (30 d) | 181 ms | API online (asks for a key) |
| [Cerebras](https://free-llm.com/provider/cerebras) | Endpoint | 🟢 API online | 100% (30 d) | 170 ms | API online (asks for a key) |
| [CLoD](https://free-llm.com/provider/clod) | Endpoint | 🟢 API online | 100% (4 d) | 432 ms | Public model list: all 3 listed models present |
| [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) | Endpoint | 🟢 API online | 100% (30 d) | 282 ms | API online (asks for a key) |
| [Cohere](https://free-llm.com/provider/cohere) | Endpoint | 🟢 API online | 100% (30 d) | 172 ms | API online (asks for a key) |
| [Coze](https://free-llm.com/provider/coze) | Endpoint | 🟢 API online | 100% (3 d) | 554 ms | API online (HTTP 404) |
| [Dahl Inference](https://free-llm.com/provider/dahl-inference) | Endpoint | 🟢 API online | 100% (30 d) | 109 ms | Public model list: all 3 listed models present |
| [dl.new](https://free-llm.com/provider/dl-new) | Endpoint | 🟢 API online | 100% (7 d) | 81 ms | API online (asks for a key) |
| [DropRouter](https://free-llm.com/provider/droprouter) | Endpoint | 🟢 API online | 100% (4 d) | 665 ms | Public model list: all 6 listed models present |
| [EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers) | Endpoint | 🟢 API online | 100% (4 d) | 105 ms | API online (HTTP 404) |
| [Fireworks AI](https://free-llm.com/provider/fireworks-ai) | Endpoint | 🟢 API online | 100% (30 d) | 109 ms | API online (asks for a key) |
| [FLOPMesh](https://free-llm.com/provider/flopmesh) | Endpoint | 🟢 API online | 100% (5 d) | 550 ms | Public model list: all 3 listed models present |
| [FreeInference](https://free-llm.com/provider/freeinference) | Endpoint | 🟢 API online | 100% (30 d) | 391 ms | Public model list: all 3 listed models present |
| [Gonka Broker](https://free-llm.com/provider/gonka-broker) | Endpoint | 🟢 API online | 100% (30 d) | 94 ms | Public model list: all 3 listed models present |
| [Hackrouter](https://free-llm.com/provider/hackrouter) | Endpoint | 🟢 API online | 100% (10 d) | 257 ms | Public model list: all 7 listed models present |
| [Heli](https://free-llm.com/provider/heli) | Endpoint | 🟢 API online | 100% (3 d) | 257 ms | API online (asks for a key) |
| [HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai) | Endpoint | 🟢 API online | 100% (30 d) | 662 ms | API online (asks for a key) |
| [iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark) | Endpoint | 🟢 API online | 100% (30 d) | 509 ms | API online (asks for a key) |
| [Inferaft](https://free-llm.com/provider/inferaft) | Endpoint | 🟢 API online | 100% (9 d) | 414 ms | API online (asks for a key) |
| [Inferbase](https://free-llm.com/provider/inferbase) | Endpoint | 🟢 API online | 100% (30 d) | 265 ms | Public model list: all 4 listed models present |
| [Infercom](https://free-llm.com/provider/infercom) | Endpoint | 🟢 API online | 100% (4 d) | 130 ms | Public model list: all 6 listed models present |
| [Inola](https://free-llm.com/provider/inola) | Endpoint | 🟢 API online | 100% (19 d) | 108 ms | API online (HTTP 404) |
| [Inpherio](https://free-llm.com/provider/inpherio) | Endpoint | 🟢 API online | 100% (24 d) | 192 ms | Public model list: all 6 listed models present |
| [Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai) | Endpoint | 🟢 API online | 100% (30 d) | 218 ms | Public model list: 8 of 8 listed models not found (jina-embeddings-v5-text-small, jina-embeddings-v5-text-nano, jina-embeddings-v5-omni-small) |
| [Kado](https://free-llm.com/provider/kado) | Endpoint | 🟢 API online | 100% (26 d) | 710 ms | Public model list: all 1 listed models present |
| [Kiosapi.id](https://free-llm.com/provider/kiosapi) | Endpoint | 🟢 API online | 100% (30 d) | 691 ms | Public model list: all 3 listed models present |
| [KRAFTON Raon](https://free-llm.com/provider/krafton-raon) | Endpoint | 🟢 API online | 100% (4 d) | 516 ms | API online (asks for a key) |
| [Liquid AI](https://free-llm.com/provider/liquid-ai) | Endpoint | 🟢 API online | 100% (4 d) | 170 ms | API online (asks for a key) |
| [LLM.kiwi](https://free-llm.com/provider/llm-kiwi) | Endpoint | 🟢 API online | 86.7% (30 d) | 126 ms | Public model list: all 5 listed models present |
| [LLMTR](https://free-llm.com/provider/llmtr) | Endpoint | 🟢 API online | 100% (30 d) | 530 ms | Public model list: all 7 listed models present |
| [MegaNova AI](https://free-llm.com/provider/meganova) | Endpoint | 🟢 API online | 100% (30 d) | 624 ms | Public model list: all 12 listed models present |
| [Mixlayer](https://free-llm.com/provider/mixlayer) | Endpoint | 🟢 API online | 100% (30 d) | 522 ms | Public model list: all 1 listed models present |
| [Moark (Gitee AI)](https://free-llm.com/provider/moark) | Endpoint | 🟢 API online | 100% (30 d) | 1889 ms | Public model list: all 3 listed models present |
| [ModelScope](https://free-llm.com/provider/modelscope) | Endpoint | 🟢 API online | 100% (30 d) | 759 ms | Public model list: all 24 listed models present |
| [Munito AI](https://free-llm.com/provider/munito-ai) | Endpoint | 🟢 API online | 100% (4 d) | 131 ms | Public model list: all 1 listed models present |
| [Nous Portal](https://free-llm.com/provider/nous-portal) | Endpoint | 🟢 API online | 100% (30 d) | 292 ms | Public model list: all 1 listed models present |
| [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim) | Endpoint | 🟢 API online | 100% (30 d) | 105 ms | Public model list: all 14 listed models present |
| [OrcaRouter](https://free-llm.com/provider/orcarouter) | Endpoint | 🟢 API online | 100% (30 d) | 168 ms | Public model list: all 2 listed models present |
| [OVH AI Endpoints](https://free-llm.com/provider/ovh-ai) | Endpoint | 🟢 API online | 100% (30 d) | 121 ms | Public model list: all 29 listed models present |
| [Plugsky](https://free-llm.com/provider/plugsky) | Endpoint | 🟢 API online | 100% (30 d) | 148 ms | Public model list: all 2 listed models present |
| [Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai) | Endpoint | 🟢 API online | 100% (11 d) | 173 ms | Public model list: 1 of 7 listed models not found (claude-3-5-haiku-20241022:free) |
| [Pollinations.ai](https://free-llm.com/provider/pollinations-ai) | Endpoint | 🟢 API online | 100% (30 d) | 471 ms | Public model list: all 5 listed models present |
| [Public AI](https://free-llm.com/provider/public-ai) | Endpoint | 🟢 API online | 100% (4 d) | 257 ms | Public model list: all 5 listed models present |
| [Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba) | Endpoint | 🟢 API online | 100% (30 d) | 567 ms | API online (asks for a key) |
| [Regolo.ai](https://free-llm.com/provider/regolo-ai) | Endpoint | 🟢 API online | 100% (30 d) | 128 ms | Public model list: all 10 listed models present |
| [Requesty](https://free-llm.com/provider/requesty) | Endpoint | 🟢 API online | 100% (30 d) | 242 ms | Public model list: all 4 listed models present |
| [Routeway](https://free-llm.com/provider/routeway) | Endpoint | 🟢 API online | 100% (30 d) | 104 ms | Public model list: all 6 listed models present |
| [Runcrate (free inference)](https://free-llm.com/provider/runcrate) | Endpoint | 🟢 API online | 100% (30 d) | 171 ms | Public model list: all 2 listed models present |
| [Sail Research](https://free-llm.com/provider/sail-research) | Endpoint | 🟢 API online | 100% (30 d) | 506 ms | API online (asks for a key) |
| [Sarvam AI](https://free-llm.com/provider/sarvam-ai) | Endpoint | 🟢 API online | 100% (30 d) | 331 ms | Public model list: all 2 listed models present |
| [Scaleway Generative APIs](https://free-llm.com/provider/scaleway) | Endpoint | 🟢 API online | 100% (30 d) | 83 ms | API online (asks for a key) |
| [SEA-LION API](https://free-llm.com/provider/sea-lion) | Endpoint | 🟢 API online | 100% (30 d) | 317 ms | API online (asks for a key) |
| [SenseNova (SenseTime)](https://free-llm.com/provider/sensenova) | Endpoint | 🟢 API online | 100% (30 d) | 902 ms | API online (asks for a key) |
| [SiliconFlow](https://free-llm.com/provider/siliconflow) | Endpoint | 🟢 API online | 100% (30 d) | 725 ms | API online (asks for a key) |
| [SimpleLLM](https://free-llm.com/provider/simplellm) | Endpoint | 🟢 API online | 100% (30 d) | 138 ms | API online (asks for a key) |
| [SuperToken](https://free-llm.com/provider/supertoken) | Endpoint | 🟢 API online | 100% (5 d) | 286 ms | API online (asks for a key) |
| [Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub) | Endpoint | 🟢 API online | 100% (30 d) | 445 ms | API online (asks for a key) |
| [TensorNet App](https://free-llm.com/provider/tensornet-app) | Endpoint | 🟢 API online | 100% (5 d) | 345 ms | Public model list: all 1 listed models present |
| [Token Harbor](https://free-llm.com/provider/token-harbor) | Endpoint | 🟢 API online | 100% (30 d) | 192 ms | API online (asks for a key) |
| [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs) | Endpoint | 🟢 API online | 100% (26 d) | 279 ms | Public model list: all 10 listed models present |
| [Vaaya](https://free-llm.com/provider/vaaya) | Endpoint | 🟢 API online | 100% (19 d) | 154 ms | Public model list: all 5 listed models present |
| [Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway) | Endpoint | 🟢 API online | 100% (30 d) | 134 ms | Public model list: all 11 listed models present |
| [VLM Run Gateway](https://free-llm.com/provider/vlm-run) | Endpoint | 🟢 API online | 100% (30 d) | 293 ms | API online (asks for a key) |
| [Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark) | Endpoint | 🟢 API online | 100% (30 d) | 712 ms | API online (asks for a key) |
| [Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai) | Endpoint | 🟢 API online | 100% (30 d) | 604 ms | API online (HTTP 404) |
| [Z.AI (GLM)](https://free-llm.com/provider/z-ai) | Endpoint | 🟢 API online | 100% (30 d) | 242 ms | API online (asks for a key) |
| [Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel) | Endpoint | 🟢 API online | 100% (30 d) | 246 ms | API online (asks for a key) |
| [Zro (MoonMath)](https://free-llm.com/provider/zro) | Endpoint | 🟢 API online | 100% (30 d) | 136 ms | API online (asks for a key) |

Local runtimes (Ollama, LM Studio…) run on your machine and are not checked. Found a provider that no longer works? [Open an issue](https://github.com/nejib1/Free-LLM/issues).
