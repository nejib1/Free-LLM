# Free LLM API status

Checked every day by [free-llm.com](https://free-llm.com/status). Last run: **2026-12-06 02:31 UTC**. Live page: <https://free-llm.com/status> · JSON: <https://free-llm.com/status.json>

- **Live test** = a real chat request ("Reply with OK") sent with a free-tier key, or with no key at all where the provider allows it. Proves the free tier answers today. **4 of 4** passed.
- **Endpoint check** = `GET /models` without a key. Proves the API is online (a 401 "asks for a key" counts as online) and, when the model list is public, that the models we list still exist. It does not prove the free tier. **69 of 69** online.

| Provider | Check | Today | 30-day uptime | Latency | Notes |
|---|---|---|---|---|---|
| [Google AI Studio](https://free-llm.com/provider/google-ai-studio) | Live test | 🟢 Free tier answered | 100% (8 d) | 425 ms | Answered a real request (`gemini-3.1-flash-lite`) |
| [Groq](https://free-llm.com/provider/groq-cloud) | Live test | 🟢 Free tier answered | 100% (8 d) | 127 ms | Answered a real request (`openai/gpt-oss-20b`) |
| [Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway) | Live test | 🟢 Free tier answered | 100% (8 d) | 670 ms | Answered a real request (`kilo-auto/free`) |
| [OpenRouter](https://free-llm.com/provider/openrouter) | Live test | 🟢 Free tier answered | 100% (8 d) | 770 ms | Answered a real request (`nvidia/nemotron-3-ultra-550b-a55b:free`) |
| [Agnes AI](https://free-llm.com/provider/agnes-ai) | Endpoint | 🟢 API online | 100% (8 d) | 272 ms | Public model list: all 3 listed models present |
| [AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde) | Endpoint | 🟢 API online | 100% (8 d) | 465 ms | Public model list: 4 of 5 listed models not found (koboldcpp/gemma-4-E4B-it, koboldcpp/Qwen3-4B, koboldcpp/Llama-3.2-1B-Instruct) |
| [AIHubMix (free models)](https://free-llm.com/provider/aihubmix) | Endpoint | 🟢 API online | 100% (8 d) | 222 ms | Public model list: all 8 listed models present |
| [Aion Labs](https://free-llm.com/provider/aion-labs) | Endpoint | 🟢 API online | 100% (8 d) | 282 ms | Public model list: all 3 listed models present |
| [AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china) | Endpoint | 🟢 API online | 100% (8 d) | 664 ms | API online (asks for a key) |
| [AMD Token Lab](https://free-llm.com/provider/amd-token-lab) | Endpoint | 🟢 API online | 100% (8 d) | 304 ms | API online (asks for a key) |
| [AxForge](https://free-llm.com/provider/axforge) | Endpoint | 🟢 API online | 100% (8 d) | 215 ms | API online (asks for a key) |
| [Baichuan AI](https://free-llm.com/provider/baichuan) | Endpoint | 🟢 API online | 100% (8 d) | 947 ms | API online (asks for a key) |
| [Baseten](https://free-llm.com/provider/baseten) | Endpoint | 🟢 API online | 100% (8 d) | 198 ms | API online (asks for a key) |
| [BazaarLink](https://free-llm.com/provider/bazaarlink) | Endpoint | 🟢 API online | 100% (8 d) | 1667 ms | Public model list: all 4 listed models present |
| [Bytez](https://free-llm.com/provider/bytez) | Endpoint | 🟢 API online | 100% (8 d) | 188 ms | API online (asks for a key) |
| [Cerebras](https://free-llm.com/provider/cerebras) | Endpoint | 🟢 API online | 100% (8 d) | 198 ms | API online (asks for a key) |
| [CheapLLM](https://free-llm.com/provider/cheapllm) | Endpoint | 🟢 API online | 100% (8 d) | 115 ms | Public model list: all 1 listed models present |
| [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) | Endpoint | 🟢 API online | 100% (8 d) | 273 ms | API online (asks for a key) |
| [Cohere](https://free-llm.com/provider/cohere) | Endpoint | 🟢 API online | 100% (8 d) | 191 ms | API online (asks for a key) |
| [Dahl Inference](https://free-llm.com/provider/dahl-inference) | Endpoint | 🟢 API online | 100% (8 d) | 120 ms | Public model list: all 3 listed models present |
| [Fireworks AI](https://free-llm.com/provider/fireworks-ai) | Endpoint | 🟢 API online | 100% (8 d) | 94 ms | API online (asks for a key) |
| [FreeInference](https://free-llm.com/provider/freeinference) | Endpoint | 🟢 API online | 100% (8 d) | 479 ms | Public model list: all 3 listed models present |
| [Friendli AI](https://free-llm.com/provider/friendli-ai) | Endpoint | 🟢 API online | 100% (8 d) | 295 ms | API online (HTTP 404) |
| [Gonka Broker](https://free-llm.com/provider/gonka-broker) | Endpoint | 🟢 API online | 100% (8 d) | 118 ms | Public model list: all 3 listed models present |
| [Hanzo AI](https://free-llm.com/provider/hanzo) | Endpoint | 🟢 API online | 87.5% (8 d) | 990 ms | Public model list: all 5 listed models present |
| [Hetzner Inference API](https://free-llm.com/provider/hetzner-inference) | Endpoint | 🟢 API online | 100% (8 d) | 168 ms | API online (asks for a key) |
| [HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai) | Endpoint | 🟢 API online | 100% (8 d) | 641 ms | API online (asks for a key) |
| [Hyperbolic](https://free-llm.com/provider/hyperbolic) | Endpoint | 🟢 API online | 100% (8 d) | 275 ms | API online (asks for a key) |
| [iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark) | Endpoint | 🟢 API online | 100% (8 d) | 1121 ms | API online (asks for a key) |
| [Inception Labs](https://free-llm.com/provider/inception-labs) | Endpoint | 🟢 API online | 100% (8 d) | 91 ms | Public model list: all 3 listed models present |
| [Inferbase](https://free-llm.com/provider/inferbase) | Endpoint | 🟢 API online | 100% (8 d) | 241 ms | Public model list: all 4 listed models present |
| [Inpherio](https://free-llm.com/provider/inpherio) | Endpoint | 🟢 API online | 100% (1 d) | 194 ms | Public model list: all 5 listed models present |
| [Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai) | Endpoint | 🟢 API online | 100% (8 d) | 192 ms | Public model list: 5 of 5 listed models not found (jina-embeddings-v5-text-small, jina-embeddings-v5-text-nano, jina-embeddings-v5-omni-small) |
| [Kado](https://free-llm.com/provider/kado) | Endpoint | 🟢 API online | 100% (3 d) | 214 ms | Public model list: all 2 listed models present |
| [Kiosapi.id](https://free-llm.com/provider/kiosapi) | Endpoint | 🟢 API online | 100% (8 d) | 1271 ms | Public model list: all 3 listed models present |
| [LLM.kiwi](https://free-llm.com/provider/llm-kiwi) | Endpoint | 🟢 API online | 100% (8 d) | 116 ms | Public model list: all 5 listed models present |
| [LLMTR](https://free-llm.com/provider/llmtr) | Endpoint | 🟢 API online | 100% (8 d) | 883 ms | Public model list: 1 of 9 listed models not found (lgai/k-exaone-2.5) |
| [MegaNova AI](https://free-llm.com/provider/meganova) | Endpoint | 🟢 API online | 100% (8 d) | 620 ms | Public model list: all 10 listed models present |
| [Mixlayer](https://free-llm.com/provider/mixlayer) | Endpoint | 🟢 API online | 100% (8 d) | 97 ms | API online (asks for a key) |
| [Moark (Gitee AI)](https://free-llm.com/provider/moark) | Endpoint | 🟢 API online | 100% (8 d) | 1804 ms | Public model list: all 3 listed models present |
| [ModelScope](https://free-llm.com/provider/modelscope) | Endpoint | 🟢 API online | 100% (8 d) | 1154 ms | Public model list: all 21 listed models present |
| [NLP Cloud](https://free-llm.com/provider/nlp-cloud) | Endpoint | 🟢 API online | 100% (8 d) | 195 ms | API online (HTTP 404) |
| [Nous Portal](https://free-llm.com/provider/nous-portal) | Endpoint | 🟢 API online | 100% (8 d) | 287 ms | Public model list: 5 of 5 listed models not found (upstage/solar-mini4:free, stepfun/step-3.7-flash:free, qwen/qwen4-max:free) |
| [Novita AI](https://free-llm.com/provider/novita-ai) | Endpoint | 🟢 API online | 100% (8 d) | 256 ms | Public model list: 1 of 3 listed models not found (meta-llama/llama-3.3-70b-instruct) |
| [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim) | Endpoint | 🟢 API online | 100% (8 d) | 86 ms | Public model list: 2 of 16 listed models not found (google/gemma-4-31b-it, meta/muse-glimmer-30b) |
| [OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon) | Endpoint | 🟢 API online | 100% (8 d) | 386 ms | API online (public model list) |
| [OrcaRouter](https://free-llm.com/provider/orcarouter) | Endpoint | 🟢 API online | 100% (8 d) | 674 ms | Public model list: all 5 listed models present |
| [OVH AI Endpoints](https://free-llm.com/provider/ovh-ai) | Endpoint | 🟢 API online | 100% (8 d) | 118 ms | Public model list: all 26 listed models present |
| [Plugsky](https://free-llm.com/provider/plugsky) | Endpoint | 🟢 API online | 100% (8 d) | 175 ms | Public model list: all 2 listed models present |
| [Pollinations.ai](https://free-llm.com/provider/pollinations-ai) | Endpoint | 🟢 API online | 100% (8 d) | 231 ms | Public model list: all 5 listed models present |
| [Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba) | Endpoint | 🟢 API online | 100% (8 d) | 596 ms | API online (asks for a key) |
| [Regolo.ai](https://free-llm.com/provider/regolo-ai) | Endpoint | 🟢 API online | 100% (8 d) | 139 ms | Public model list: all 6 listed models present |
| [Requesty](https://free-llm.com/provider/requesty) | Endpoint | 🟢 API online | 100% (8 d) | 270 ms | Public model list: 4 of 8 listed models not found (novita/ling-3.1-flash, nvidia/muse-glimmer-30b, mistral/leanstral-1-5) |
| [Routeway](https://free-llm.com/provider/routeway) | Endpoint | 🟢 API online | 100% (8 d) | 122 ms | Public model list: 1 of 1 listed models not found (minimax-m3.1-flash:free) |
| [Runcrate (free inference)](https://free-llm.com/provider/runcrate) | Endpoint | 🟢 API online | 100% (8 d) | 179 ms | Public model list: all 5 listed models present |
| [Sail Research](https://free-llm.com/provider/sail-research) | Endpoint | 🟢 API online | 100% (8 d) | 525 ms | API online (asks for a key) |
| [Sarvam AI](https://free-llm.com/provider/sarvam-ai) | Endpoint | 🟢 API online | 100% (8 d) | 335 ms | Public model list: all 2 listed models present |
| [Scaleway Generative APIs](https://free-llm.com/provider/scaleway) | Endpoint | 🟢 API online | 100% (8 d) | 97 ms | API online (asks for a key) |
| [SEA-LION API](https://free-llm.com/provider/sea-lion) | Endpoint | 🟢 API online | 100% (8 d) | 277 ms | API online (asks for a key) |
| [SenseNova (SenseTime)](https://free-llm.com/provider/sensenova) | Endpoint | 🟢 API online | 100% (8 d) | 882 ms | API online (asks for a key) |
| [SiliconFlow](https://free-llm.com/provider/siliconflow) | Endpoint | 🟢 API online | 100% (8 d) | 837 ms | API online (asks for a key) |
| [SimpleLLM](https://free-llm.com/provider/simplellm) | Endpoint | 🟢 API online | 100% (8 d) | 133 ms | API online (asks for a key) |
| [Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub) | Endpoint | 🟢 API online | 100% (8 d) | 460 ms | API online (asks for a key) |
| [Token Harbor](https://free-llm.com/provider/token-harbor) | Endpoint | 🟢 API online | 100% (8 d) | 227 ms | API online (asks for a key) |
| [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs) | Endpoint | 🟢 API online | 100% (3 d) | 478 ms | Public model list: all 8 listed models present |
| [Upstage](https://free-llm.com/provider/upstage) | Endpoint | 🟢 API online | 100% (8 d) | 787 ms | API online (asks for a key) |
| [Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway) | Endpoint | 🟢 API online | 100% (8 d) | 100 ms | Public model list: 2 of 10 listed models not found (reflection/beam-free, recursive/flint-v1.0) |
| [VLM Run Gateway](https://free-llm.com/provider/vlm-run) | Endpoint | 🟢 API online | 100% (8 d) | 206 ms | Public model list: all 5 listed models present |
| [Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark) | Endpoint | 🟢 API online | 100% (8 d) | 714 ms | API online (asks for a key) |
| [Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai) | Endpoint | 🟢 API online | 100% (8 d) | 601 ms | API online (HTTP 404) |
| [Z.AI (GLM)](https://free-llm.com/provider/z-ai) | Endpoint | 🟢 API online | 100% (8 d) | 229 ms | API online (asks for a key) |
| [Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel) | Endpoint | 🟢 API online | 100% (8 d) | 232 ms | API online (asks for a key) |
| [Zro (MoonMath)](https://free-llm.com/provider/zro) | Endpoint | 🟢 API online | 100% (8 d) | 233 ms | API online (asks for a key) |

Local runtimes (Ollama, LM Studio…) run on your machine and are not checked. Found a provider that no longer works? [Open an issue](https://github.com/nejib1/Free-LLM/issues).
