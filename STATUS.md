# Free LLM API status

Checked every day by [free-llm.com](https://free-llm.com/status). Last run: **2026-12-18 02:30 UTC**. Live page: <https://free-llm.com/status> · JSON: <https://free-llm.com/status.json>

- **Live test** = a real chat request ("Reply with OK") sent with a free-tier key, or with no key at all where the provider allows it. Proves the free tier answers today. **4 of 4** passed.
- **Endpoint check** = `GET /models` without a key. Proves the API is online (a 401 "asks for a key" counts as online) and, when the model list is public, that the models we list still exist. It does not prove the free tier. **74 of 74** online.

| Provider | Check | Today | 30-day uptime | Latency | Notes |
|---|---|---|---|---|---|
| [Google AI Studio](https://free-llm.com/provider/google-ai-studio) | Live test | 🟢 Free tier answered | 100% (19 d) | 437 ms | Answered a real request (`gemini-3.1-flash-lite`) |
| [Groq](https://free-llm.com/provider/groq-cloud) | Live test | 🟢 Free tier answered | 100% (19 d) | 405 ms | Answered a real request (`openai/gpt-oss-20b`) |
| [Kilo AI Gateway](https://free-llm.com/provider/kilo-gateway) | Live test | 🟢 Free tier answered | 100% (19 d) | 894 ms | Answered a real request (`kilo-auto/free`) |
| [OpenRouter](https://free-llm.com/provider/openrouter) | Live test | 🟢 Free tier answered | 100% (19 d) | 1021 ms | Answered a real request (`nvidia/nemotron-3-ultra-550b-a55b:free`) |
| [AetherComputee](https://free-llm.com/provider/aethercomputee) | Endpoint | 🟢 API online | 100% (11 d) | 584 ms | Public model list: all 5 listed models present |
| [Agnes AI](https://free-llm.com/provider/agnes-ai) | Endpoint | 🟢 API online | 100% (19 d) | 262 ms | API online (asks for a key) |
| [AI Horde (OpenAI-compatible front)](https://free-llm.com/provider/ai-horde) | Endpoint | 🟢 API online | 100% (19 d) | 1882 ms | Public model list: 2 of 4 listed models not found (koboldcpp/Qwen3-4B, koboldcpp/Rocinante-XL-16B-v1) |
| [AIHubMix (free models)](https://free-llm.com/provider/aihubmix) | Endpoint | 🟢 API online | 100% (19 d) | 244 ms | Public model list: 1 of 8 listed models not found (coding-kimi-k3-free) |
| [Aion Labs](https://free-llm.com/provider/aion-labs) | Endpoint | 🟢 API online | 100% (19 d) | 277 ms | Public model list: all 3 listed models present |
| [AMD Radeon Cloud (Token Factory)](https://free-llm.com/provider/amd-radeon-cloud-china) | Endpoint | 🟢 API online | 100% (19 d) | 735 ms | API online (asks for a key) |
| [AMD Token Lab](https://free-llm.com/provider/amd-token-lab) | Endpoint | 🟢 API online | 100% (19 d) | 313 ms | API online (asks for a key) |
| [Architect Inference](https://free-llm.com/provider/architect-inference) | Endpoint | 🟢 API online | 100% (7 d) | 342 ms | Public model list: all 5 listed models present |
| [AxForge](https://free-llm.com/provider/axforge) | Endpoint | 🟢 API online | 100% (19 d) | 198 ms | API online (asks for a key) |
| [Baichuan AI](https://free-llm.com/provider/baichuan) | Endpoint | 🟢 API online | 100% (19 d) | 850 ms | API online (asks for a key) |
| [Baseten](https://free-llm.com/provider/baseten) | Endpoint | 🟢 API online | 100% (19 d) | 191 ms | API online (asks for a key) |
| [BazaarLink](https://free-llm.com/provider/bazaarlink) | Endpoint | 🟢 API online | 100% (19 d) | 1748 ms | Public model list: all 4 listed models present |
| [BF16](https://free-llm.com/provider/bf16) | Endpoint | 🟢 API online | 100% (9 d) | 797 ms | Public model list: 1 of 7 listed models not found (bf16/deepseek-v4.1-flash-1017-exl3-2.5bpw) |
| [Bytez](https://free-llm.com/provider/bytez) | Endpoint | 🟢 API online | 100% (19 d) | 231 ms | API online (asks for a key) |
| [Cerebras](https://free-llm.com/provider/cerebras) | Endpoint | 🟢 API online | 100% (19 d) | 177 ms | API online (asks for a key) |
| [CheapLLM](https://free-llm.com/provider/cheapllm) | Endpoint | 🟢 API online | 100% (19 d) | 87 ms | Public model list: all 1 listed models present |
| [Cloudflare Workers AI](https://free-llm.com/provider/cloudflare-workers-ai) | Endpoint | 🟢 API online | 100% (19 d) | 472 ms | API online (asks for a key) |
| [Cohere](https://free-llm.com/provider/cohere) | Endpoint | 🟢 API online | 100% (19 d) | 177 ms | API online (asks for a key) |
| [Dahl Inference](https://free-llm.com/provider/dahl-inference) | Endpoint | 🟢 API online | 100% (19 d) | 117 ms | Public model list: all 3 listed models present |
| [Fireworks AI](https://free-llm.com/provider/fireworks-ai) | Endpoint | 🟢 API online | 100% (19 d) | 86 ms | API online (asks for a key) |
| [FreeInference](https://free-llm.com/provider/freeinference) | Endpoint | 🟢 API online | 100% (19 d) | 454 ms | Public model list: all 3 listed models present |
| [Friendli AI](https://free-llm.com/provider/friendli-ai) | Endpoint | 🟢 API online | 100% (19 d) | 304 ms | API online (HTTP 404) |
| [Gonka Broker](https://free-llm.com/provider/gonka-broker) | Endpoint | 🟢 API online | 100% (19 d) | 109 ms | Public model list: all 3 listed models present |
| [GrexLabs](https://free-llm.com/provider/grexlabs) | Endpoint | 🟢 API online | 100% (4 d) | 4317 ms | Public model list: all 7 listed models present |
| [Hanzo AI](https://free-llm.com/provider/hanzo) | Endpoint | 🟢 API online | 89.5% (19 d) | 746 ms | Public model list: all 5 listed models present |
| [HPC-AI Model APIs](https://free-llm.com/provider/hpc-ai) | Endpoint | 🟢 API online | 100% (19 d) | 674 ms | API online (asks for a key) |
| [Hyperbolic](https://free-llm.com/provider/hyperbolic) | Endpoint | 🟢 API online | 100% (19 d) | 783 ms | API online (asks for a key) |
| [iFlytek Spark Lite](https://free-llm.com/provider/iflytek-spark) | Endpoint | 🟢 API online | 100% (19 d) | 515 ms | API online (asks for a key) |
| [Inception Labs](https://free-llm.com/provider/inception-labs) | Endpoint | 🟢 API online | 100% (19 d) | 93 ms | Public model list: all 3 listed models present |
| [Inferbase](https://free-llm.com/provider/inferbase) | Endpoint | 🟢 API online | 100% (19 d) | 253 ms | Public model list: all 4 listed models present |
| [Inola](https://free-llm.com/provider/inola) | Endpoint | 🟢 API online | 100% (7 d) | 86 ms | API online (HTTP 404) |
| [Inpherio](https://free-llm.com/provider/inpherio) | Endpoint | 🟢 API online | 100% (12 d) | 167 ms | Public model list: all 6 listed models present |
| [Jina AI (Embeddings / Reader API)](https://free-llm.com/provider/jina-ai) | Endpoint | 🟢 API online | 100% (19 d) | 219 ms | Public model list: 5 of 5 listed models not found (jina-embeddings-v5-text-small, jina-embeddings-v5-text-nano, jina-embeddings-v5-omni-small) |
| [Kado](https://free-llm.com/provider/kado) | Endpoint | 🟢 API online | 100% (14 d) | 634 ms | Public model list: 1 of 2 listed models not found (kado-overflow) |
| [Kiosapi.id](https://free-llm.com/provider/kiosapi) | Endpoint | 🟢 API online | 100% (19 d) | 670 ms | Public model list: all 3 listed models present |
| [LLM.kiwi](https://free-llm.com/provider/llm-kiwi) | Endpoint | 🟢 API online | 78.9% (19 d) | 113 ms | Public model list: all 5 listed models present |
| [LLMTR](https://free-llm.com/provider/llmtr) | Endpoint | 🟢 API online | 100% (19 d) | 405 ms | Public model list: 1 of 9 listed models not found (lgai/k-exaone-2.5) |
| [MegaNova AI](https://free-llm.com/provider/meganova) | Endpoint | 🟢 API online | 100% (19 d) | 628 ms | Public model list: all 10 listed models present |
| [Mixlayer](https://free-llm.com/provider/mixlayer) | Endpoint | 🟢 API online | 100% (19 d) | 144 ms | API online (asks for a key) |
| [Moark (Gitee AI)](https://free-llm.com/provider/moark) | Endpoint | 🟢 API online | 100% (19 d) | 10280 ms | Public model list: all 3 listed models present |
| [ModelScope](https://free-llm.com/provider/modelscope) | Endpoint | 🟢 API online | 100% (19 d) | 678 ms | Public model list: all 21 listed models present |
| [NLP Cloud](https://free-llm.com/provider/nlp-cloud) | Endpoint | 🟢 API online | 100% (19 d) | 209 ms | API online (HTTP 404) |
| [Nous Portal](https://free-llm.com/provider/nous-portal) | Endpoint | 🟢 API online | 100% (19 d) | 281 ms | Public model list: 4 of 4 listed models not found (upstage/solar-mini4:free, stepfun/step-3.7-flash:free, qwen/qwen4-max:free) |
| [Novita AI](https://free-llm.com/provider/novita-ai) | Endpoint | 🟢 API online | 100% (19 d) | 313 ms | Public model list: 1 of 3 listed models not found (meta-llama/llama-3.3-70b-instruct) |
| [NVIDIA NIM](https://free-llm.com/provider/nvidia-nim) | Endpoint | 🟢 API online | 100% (19 d) | 97 ms | Public model list: 3 of 16 listed models not found (mistralai/mistral-large-4-1t-a52b, google/gemma-4-31b-it, meta/muse-glimmer-30b) |
| [OpenTyphoon (Typhoon API)](https://free-llm.com/provider/opentyphoon) | Endpoint | 🟢 API online | 100% (19 d) | 424 ms | API online (public model list) |
| [OrcaRouter](https://free-llm.com/provider/orcarouter) | Endpoint | 🟢 API online | 100% (19 d) | 403 ms | Public model list: 4 of 5 listed models not found (deepseek/deepseek-v4.1-flash-free, deepseek/deepseek-v4-flash-free, tencent/hy4-preview-free) |
| [OVH AI Endpoints](https://free-llm.com/provider/ovh-ai) | Endpoint | 🟢 API online | 100% (19 d) | 112 ms | Public model list: all 26 listed models present |
| [Plugsky](https://free-llm.com/provider/plugsky) | Endpoint | 🟢 API online | 100% (19 d) | 204 ms | Public model list: all 2 listed models present |
| [Pollinations.ai](https://free-llm.com/provider/pollinations-ai) | Endpoint | 🟢 API online | 100% (19 d) | 136 ms | Public model list: 1 of 5 listed models not found (deepseek/deepseek-v4-flash) |
| [Qwen (Alibaba)](https://free-llm.com/provider/qwen-alibaba) | Endpoint | 🟢 API online | 100% (19 d) | 651 ms | API online (asks for a key) |
| [Regolo.ai](https://free-llm.com/provider/regolo-ai) | Endpoint | 🟢 API online | 100% (19 d) | 127 ms | Public model list: all 6 listed models present |
| [Requesty](https://free-llm.com/provider/requesty) | Endpoint | 🟢 API online | 100% (19 d) | 186 ms | Public model list: 4 of 8 listed models not found (novita/ling-3.1-flash, nvidia/muse-glimmer-30b, mistral/leanstral-1-5) |
| [Routeway](https://free-llm.com/provider/routeway) | Endpoint | 🟢 API online | 100% (19 d) | 108 ms | Public model list: 1 of 1 listed models not found (minimax-m3.1-flash:free) |
| [Runcrate (free inference)](https://free-llm.com/provider/runcrate) | Endpoint | 🟢 API online | 100% (19 d) | 155 ms | Public model list: all 2 listed models present |
| [Sail Research](https://free-llm.com/provider/sail-research) | Endpoint | 🟢 API online | 100% (19 d) | 529 ms | API online (asks for a key) |
| [Sarvam AI](https://free-llm.com/provider/sarvam-ai) | Endpoint | 🟢 API online | 100% (19 d) | 336 ms | Public model list: all 2 listed models present |
| [Scaleway Generative APIs](https://free-llm.com/provider/scaleway) | Endpoint | 🟢 API online | 100% (19 d) | 89 ms | API online (asks for a key) |
| [SEA-LION API](https://free-llm.com/provider/sea-lion) | Endpoint | 🟢 API online | 100% (19 d) | 272 ms | API online (asks for a key) |
| [SenseNova (SenseTime)](https://free-llm.com/provider/sensenova) | Endpoint | 🟢 API online | 100% (19 d) | 699 ms | API online (asks for a key) |
| [SiliconFlow](https://free-llm.com/provider/siliconflow) | Endpoint | 🟢 API online | 100% (19 d) | 871 ms | API online (asks for a key) |
| [SimpleLLM](https://free-llm.com/provider/simplellm) | Endpoint | 🟢 API online | 100% (19 d) | 92 ms | API online (asks for a key) |
| [Tencent Cloud TokenHub](https://free-llm.com/provider/tencent-tokenhub) | Endpoint | 🟢 API online | 100% (19 d) | 452 ms | API online (asks for a key) |
| [Token Harbor](https://free-llm.com/provider/token-harbor) | Endpoint | 🟢 API online | 100% (19 d) | 187 ms | API online (asks for a key) |
| [UncensoredLabs](https://free-llm.com/provider/uncensoredlabs) | Endpoint | 🟢 API online | 100% (14 d) | 315 ms | Public model list: 3 of 8 listed models not found (deepseek-v4.1-flash-fast, deepseek-v4.1-flash-1017-abliterated, deepseek-v4.1-flash-abliterated-fast) |
| [Upstage](https://free-llm.com/provider/upstage) | Endpoint | 🟢 API online | 100% (19 d) | 748 ms | API online (asks for a key) |
| [Vaaya](https://free-llm.com/provider/vaaya) | Endpoint | 🟢 API online | 100% (7 d) | 123 ms | Public model list: all 5 listed models present |
| [Vercel AI Gateway](https://free-llm.com/provider/vercel-ai-gateway) | Endpoint | 🟢 API online | 100% (19 d) | 119 ms | Public model list: 2 of 10 listed models not found (reflection/beam-free, recursive/flint-v1.0) |
| [VLM Run Gateway](https://free-llm.com/provider/vlm-run) | Endpoint | 🟢 API online | 100% (19 d) | 215 ms | Public model list: 1 of 5 listed models not found (zai-org/glm-ocr) |
| [Volcengine Ark (ByteDance Doubao)](https://free-llm.com/provider/volcengine-ark) | Endpoint | 🟢 API online | 100% (19 d) | 674 ms | API online (asks for a key) |
| [Voyage AI (embeddings & rerankers)](https://free-llm.com/provider/voyage-ai) | Endpoint | 🟢 API online | 100% (19 d) | 621 ms | API online (HTTP 404) |
| [Z.AI (GLM)](https://free-llm.com/provider/z-ai) | Endpoint | 🟢 API online | 100% (19 d) | 231 ms | API online (asks for a key) |
| [Zhipu BigModel (China)](https://free-llm.com/provider/zhipu-bigmodel) | Endpoint | 🟢 API online | 100% (19 d) | 259 ms | API online (asks for a key) |
| [Zro (MoonMath)](https://free-llm.com/provider/zro) | Endpoint | 🟢 API online | 100% (19 d) | 93 ms | API online (asks for a key) |

Local runtimes (Ollama, LM Studio…) run on your machine and are not checked. Found a provider that no longer works? [Open an issue](https://github.com/nejib1/Free-LLM/issues).
