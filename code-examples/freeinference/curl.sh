# ===============================================
# FreeInference - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://freeinference.org
# ===============================================

curl https://freeinference.org/v1/chat/completions \
  -H "Authorization: Bearer YOUR_FREEINFERENCE_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-v4-flash",
    "messages": [
      {"role": "user", "content": "Give me three tips for writing clean code."}
    ]
  }'