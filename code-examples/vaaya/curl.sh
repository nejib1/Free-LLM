# ===============================================
# Vaaya - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://vaaya.ai/free-llm-api
# ===============================================

curl https://vaaya.ai/api/llm/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "vaaya/free",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'