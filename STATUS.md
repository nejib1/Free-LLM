# Free LLM API status

Checked every day by [free-llm.com](https://free-llm.com/status). Last run: **2027-01-02 02:30 UTC**. Live page: <https://free-llm.com/status> · JSON: <https://free-llm.com/status.json>

- **Live test** = a real chat request ("Reply with OK") sent with a free-tier key, or with no key at all where the provider allows it. Proves the free tier answers today. **4 of 4** passed.
- **Endpoint check** = `GET /models` without a key. Proves the API is online (a 401 "asks for a key" counts as online) and, when the model list is public, that the models we list still exist. It does not prove the free tier. **90 of 90** online.

| Provider | Check | Today | 30-day uptime | Latency | Notes |
|---|---|---|---|---|---|
| [Google AI Studio](https://free-llm.com/provider/google-ai-studio) | Live test | 🟢 Free tier answered | 100% (30 d) | 528 ms | Answered a real request (`gemini-3.1-flash-lite`) |
| [Groq](https://free-llm.com/provider/groq-cloud) | Live test | 🟢 Free tier answered | 96.7% (30 d) | 258 ms | Answered a real request (`openai/gpt-oss-20b`) |
| [Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway) | Live test | 🟢 Free tier answered | 100% (30 d) | 1366 ms | Answered a real request (`kilo-auto/free`) |
| [OpenRouter](https://free-llm.com/provider/openrouter) | Live test | 🟢 Free tier answered | 100% (30 d) | 616 ms | Answered a real request (`nvidia/nemotron-3-ultra-550b-a55b:free`) |
| [Adaption](https://free-llm.com/provider/adaption-labs) | Endpoint | 🟢 API online | 100% (2 d) | 471 ms | API online (asks for a key) |
| [AetherComputee](https://free-llm.com/provider/aethercomputee) | Endpoint | 🟢 API online | 100% (26 d) | 511 ms | Public model list: all 5 listed models present |
| [Agnes AI](https://free-llm.com/provider/agnes-ai) | Endpoint | 🟢 API online | 100% (30 d) | 342 ms | API online (asks for a key) |
| [AI API](https://free-llm.com/provider/ai-api) | Endpoint | 🟢 API online | 100% (1 d) | 120 ms | API online (asks for a key) |
| [AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde) | Endpoint | 🟢 API online | 100% (30 d) | 4518 ms | Public model list: all 3 listed models present |
| [AIHubMix (free models)](https://free-llm.com/provider/aihubmix) | Endpoint | 🟢 API online | 100% (30 d) | 228 ms | Public model list: all 20 listed models present |
| [Aion Labs](https://free-llm.com/provider/aion-labs) | Endpoint | 🟢 API online | 100% (30 d) | 262 ms | Public model list: all 3 listed models present |
| [AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china) | Endpoint | 🟢 API online | 100% (30 d) | 828 ms | API online (asks for a key) |
| [AMD Token Lab](https://free-llm.com/provider/amd-token-lab) | Endpoint | 🟢 API online | 100% (30 d) | 295 ms | API online (asks for a key) |
| [Ant Digital DTMaaS](https://free-llm.com/provider/ant-digital-dtmaas) | Endpoint | 🟢 API online | 100% (11 d) | 890 ms | API online (asks for a key) |
| [Anti-Refusal](https://free-llm.com/provider/anti-refusal) | Endpoint | 🟢 API online | 100% (3 d) | 783 ms | API online (asks for a key) |
| [Architect Inference](https://free-llm.com/provider/architect-inference) | Endpoint | 🟢 API online | 100% (22 d) | 399 ms | Public model list: all 5 listed models present |
| [Arka (BuildItOmi)](https://free-llm.com/provider/arka-builditomi) | Endpoint | 🟢 API online | 100% (7 d) | 221 ms | Public model list: all 1 listed models present |
| [AxForge](https://free-llm.com/provider/axforge) | Endpoint | 🟢 API online | 100% (30 d) | 209 ms | API online (asks for a key) |
| [Baichuan AI](https://free-llm.com/provider/baichuan) | Endpoint | 🟢 API online | 100% (30 d) | 965 ms | API online (asks for a key) |
| [Baseten](https://free-llm.com/provider/baseten) | Endpoint | 🟢 API online | 100% (30 d) | 169 ms | API online (asks for a key) |
| [BazaarLink](https://free-llm.com/provider/bazaarlink) | Endpoint | 🟢 API online | 100% (30 d) | 1678 ms | Public model list: all 5 listed models present |
| [BF16](https://free-llm.com/provider/bf16) | Endpoint | 🟢 API online | 100% (24 d) | 602 ms | Public model list: all 6 listed models present |
| [Bytez](https://free-llm.com/provider/bytez) | Endpoint | 🟢 API online | 100% (30 d) | 221 ms | API online (asks for a key) |
| [Cerebras](https://free-llm.com/provider/cerebras) | Endpoint | 🟢 API online | 100% (30 d) | 226 ms | API online (asks for a key) |
| [CLoD](https://free-llm.com/provider/clod) | Endpoint | 🟢 API online | 100% (7 d) | 458 ms | Public model list: all 3 listed models present |
| [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) | Endpoint | 🟢 API online | 100% (30 d) | 327 ms | API online (asks for a key) |
| [Cohere](https://free-llm.com/provider/cohere) | Endpoint | 🟢 API online | 100% (30 d) | 222 ms | API online (asks for a key) |
| [Coze](https://free-llm.com/provider/coze) | Endpoint | 🟢 API online | 100% (6 d) | 606 ms | API online (HTTP 404) |
| [Dahl Inference](https://free-llm.com/provider/dahl-inference) | Endpoint | 🟢 API online | 100% (30 d) | 208 ms | Public model list: all 3 listed models present |
| [dl.new](https://free-llm.com/provider/dl-new) | Endpoint | 🟢 API online | 100% (10 d) | 153 ms | API online (asks for a key) |
| [EdgeOne Makers Models](https://free-llm.com/provider/edgeone-makers) | Endpoint | 🟢 API online | 100% (7 d) | 328 ms | API online (HTTP 404) |
| [Fireworks AI](https://free-llm.com/provider/fireworks-ai) | Endpoint | 🟢 API online | 100% (30 d) | 144 ms | API online (asks for a key) |
| [FLOPMesh](https://free-llm.com/provider/flopmesh) | Endpoint | 🟢 API online | 100% (8 d) | 313 ms | Public model list: all 3 listed models present |
| [FreeInference](https://free-llm.com/provider/freeinference) | Endpoint | 🟢 API online | 100% (30 d) | 432 ms | Public model list: all 3 listed models present |
| [Gonka Broker](https://free-llm.com/provider/gonka-broker) | Endpoint | 🟢 API online | 100% (30 d) | 137 ms | Public model list: all 3 listed models present |
| [Hackrouter](https://free-llm.com/provider/hackrouter) | Endpoint | 🟢 API online | 100% (13 d) | 304 ms | Public model list: all 7 listed models present |
| [Heli](https://free-llm.com/provider/heli) | Endpoint | 🟢 API online | 100% (6 d) | 339 ms | API online (asks for a key) |
| [HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai) | Endpoint | 🟢 API online | 100% (30 d) | 663 ms | API online (asks for a key) |
| [iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark) | Endpoint | 🟢 API online | 100% (30 d) | 557 ms | API online (asks for a key) |
| [Inferbase](https://free-llm.com/provider/inferbase) | Endpoint | 🟢 API online | 100% (30 d) | 285 ms | Public model list: all 4 listed models present |
| [Infercom](https://free-llm.com/provider/infercom) | Endpoint | 🟢 API online | 100% (7 d) | 189 ms | Public model list: all 6 listed models present |
| [Inola](https://free-llm.com/provider/inola) | Endpoint | 🟢 API online | 100% (22 d) | 145 ms | API online (asks for a key) |
| [Inpherio](https://free-llm.com/provider/inpherio) | Endpoint | 🟢 API online | 100% (27 d) | 249 ms | Public model list: all 6 listed models present |
| [Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai) | Endpoint | 🟢 API online | 100% (30 d) | 243 ms | Public model list: 8 of 8 listed models not found (jina-embeddings-v5-text-small, jina-embeddings-v5-text-nano, jina-embeddings-v5-omni-small) |
| [Kado](https://free-llm.com/provider/kado) | Endpoint | 🟢 API online | 100% (29 d) | 751 ms | Public model list: all 1 listed models present |
| [Kiosapi.id](https://free-llm.com/provider/kiosapi) | Endpoint | 🟢 API online | 100% (30 d) | 581 ms | Public model list: all 3 listed models present |
| [KRAFTON Raon](https://free-llm.com/provider/krafton-raon) | Endpoint | 🟢 API online | 100% (7 d) | 527 ms | API online (asks for a key) |
| [LG EXAONE](https://free-llm.com/provider/lg-exaone) | Endpoint | 🟢 API online | 100% (2 d) | 653 ms | API online (asks for a key) |
| [Liquid AI](https://free-llm.com/provider/liquid-ai) | Endpoint | 🟢 API online | 100% (7 d) | 202 ms | API online (asks for a key) |
| [LLM.kiwi](https://free-llm.com/provider/llm-kiwi) | Endpoint | 🟢 API online | 86.7% (30 d) | 154 ms | Public model list: all 5 listed models present |
| [LLMTR](https://free-llm.com/provider/llmtr) | Endpoint | 🟢 API online | 100% (30 d) | 1060 ms | Public model list: all 7 listed models present |
| [MegaNova AI](https://free-llm.com/provider/meganova) | Endpoint | 🟢 API online | 100% (30 d) | 635 ms | Public model list: all 12 listed models present |
| [Mixlayer](https://free-llm.com/provider/mixlayer) | Endpoint | 🟢 API online | 100% (30 d) | 344 ms | Public model list: all 1 listed models present |
| [Moark (Gitee AI)](https://free-llm.com/provider/moark) | Endpoint | 🟢 API online | 100% (30 d) | 2163 ms | Public model list: all 2 listed models present |
| [ModelScope](https://free-llm.com/provider/modelscope) | Endpoint | 🟢 API online | 100% (30 d) | 719 ms | Public model list: all 24 listed models present |
| [Munito AI](https://free-llm.com/provider/munito-ai) | Endpoint | 🟢 API online | 100% (7 d) | 107 ms | Public model list: all 1 listed models present |
| [NexRoute](https://free-llm.com/provider/nexroute) | Endpoint | 🟢 API online | 100% (2 d) | 153 ms | Public model list: all 2 listed models present |
| [Nous Portal](https://free-llm.com/provider/nous-portal) | Endpoint | 🟢 API online | 100% (30 d) | 343 ms | Public model list: all 1 listed models present |
| [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim) | Endpoint | 🟢 API online | 100% (30 d) | 111 ms | Public model list: all 14 listed models present |
| [OpenCSG](https://free-llm.com/provider/opencsg) | Endpoint | 🟢 API online | 100% (2 d) | 1027 ms | Public model list: 1 of 8 listed models not found (MiniMax-M2.5) |
| [OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon) | Endpoint | 🟢 API online | 93.3% (30 d) | 6560 ms | API online (public model list) |
| [OrcaRouter](https://free-llm.com/provider/orcarouter) | Endpoint | 🟢 API online | 100% (30 d) | 351 ms | Public model list: all 2 listed models present |
| [OVH AI Endpoints](https://free-llm.com/provider/ovh-ai) | Endpoint | 🟢 API online | 100% (30 d) | 124 ms | Public model list: all 29 listed models present |
| [Plugsky](https://free-llm.com/provider/plugsky) | Endpoint | 🟢 API online | 100% (30 d) | 210 ms | Public model list: all 2 listed models present |
| [Poixe AI](https://free-llm.com/provider/poixe-aipoixe-ai) | Endpoint | 🟢 API online | 100% (14 d) | 184 ms | Public model list: all 6 listed models present |
| [Pollinations.ai](https://free-llm.com/provider/pollinations-ai) | Endpoint | 🟢 API online | 100% (30 d) | 271 ms | Public model list: all 5 listed models present |
| [Public AI](https://free-llm.com/provider/public-ai) | Endpoint | 🟢 API online | 85.7% (7 d) | 309 ms | Public model list: all 5 listed models present |
| [Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba) | Endpoint | 🟢 API online | 100% (30 d) | 525 ms | API online (asks for a key) |
| [Reflection AI](https://free-llm.com/provider/reflection-ai) | Endpoint | 🟢 API online | 100% (2 d) | 505 ms | API online (asks for a key) |
| [Regolo.ai](https://free-llm.com/provider/regolo-ai) | Endpoint | 🟢 API online | 100% (30 d) | 166 ms | Public model list: all 10 listed models present |
| [Requesty](https://free-llm.com/provider/requesty) | Endpoint | 🟢 API online | 100% (30 d) | 226 ms | Public model list: all 4 listed models present |
| [Routeway](https://free-llm.com/provider/routeway) | Endpoint | 🟢 API online | 100% (30 d) | 194 ms | Public model list: all 6 listed models present |
| [Sail Research](https://free-llm.com/provider/sail-research) | Endpoint | 🟢 API online | 100% (30 d) | 511 ms | API online (asks for a key) |
| [Sarvam AI](https://free-llm.com/provider/sarvam-ai) | Endpoint | 🟢 API online | 100% (30 d) | 329 ms | Public model list: all 2 listed models present |
| [Scaleway Generative APIs](https://free-llm.com/provider/scaleway) | Endpoint | 🟢 API online | 100% (30 d) | 99 ms | API online (asks for a key) |
| [SEA-LION API](https://free-llm.com/provider/sea-lion) | Endpoint | 🟢 API online | 100% (30 d) | 294 ms | API online (asks for a key) |
| [SenseNova (SenseTime)](https://free-llm.com/provider/sensenova) | Endpoint | 🟢 API online | 100% (30 d) | 693 ms | API online (asks for a key) |
| [SiliconFlow](https://free-llm.com/provider/siliconflow) | Endpoint | 🟢 API online | 100% (30 d) | 674 ms | API online (asks for a key) |
| [SimpleLLM](https://free-llm.com/provider/simplellm) | Endpoint | 🟢 API online | 100% (30 d) | 144 ms | API online (asks for a key) |
| [Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub) | Endpoint | 🟢 API online | 100% (30 d) | 686 ms | API online (asks for a key) |
| [TensorNet App](https://free-llm.com/provider/tensornet-app) | Endpoint | 🟢 API online | 100% (8 d) | 337 ms | Public model list: all 1 listed models present |
| [Token Harbor](https://free-llm.com/provider/token-harbor) | Endpoint | 🟢 API online | 100% (30 d) | 206 ms | API online (asks for a key) |
| [TokenRouter](https://free-llm.com/provider/tokenrouter) | Endpoint | 🟢 API online | 100% (2 d) | 216 ms | API online (asks for a key) |
| [TrueOpen](https://free-llm.com/provider/trueopen) | Endpoint | 🟢 API online | 100% (3 d) | 143 ms | Public model list: all 1 listed models present |
| [UncensoredAI](https://free-llm.com/provider/uncensoredai) | Endpoint | 🟢 API online | 100% (2 d) | 168 ms | API online (asks for a key) |
| [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs) | Endpoint | 🟢 API online | 100% (29 d) | 307 ms | Public model list: 1 of 10 listed models not found (glm-5.3-abliterated) |
| [Vaaya](https://free-llm.com/provider/vaaya) | Endpoint | 🟢 API online | 100% (22 d) | 185 ms | Public model list: all 5 listed models present |
| [Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway) | Endpoint | 🟢 API online | 100% (30 d) | 144 ms | Public model list: all 11 listed models present |
| [VLM Run Gateway](https://free-llm.com/provider/vlm-run) | Endpoint | 🟢 API online | 100% (30 d) | 317 ms | API online (asks for a key) |
| [Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark) | Endpoint | 🟢 API online | 100% (30 d) | 703 ms | API online (asks for a key) |
| [Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai) | Endpoint | 🟢 API online | 100% (30 d) | 254 ms | API online (HTTP 404) |
| [Z.AI (GLM)](https://free-llm.com/provider/z-ai) | Endpoint | 🟢 API online | 100% (30 d) | 331 ms | API online (asks for a key) |
| [Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel) | Endpoint | 🟢 API online | 100% (30 d) | 301 ms | API online (asks for a key) |
| [Zro (MoonMath)](https://free-llm.com/provider/zro) | Endpoint | 🟢 API online | 100% (30 d) | 129 ms | API online (asks for a key) |

Local runtimes (Ollama, LM Studio…) run on your machine and are not checked. Found a provider that no longer works? [Open an issue](https://github.com/nejib1/Free-LLM/issues).
