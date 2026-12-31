# ===============================================
# TrueOpen - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://platform.trueopen.ai/
# ===============================================

curl https://llm.trueopen.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "huihui-ai/huihui-qwen3.8-27b-abliterated",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'