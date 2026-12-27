# ===============================================
# Liquid AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.liquid.ai/api
# ===============================================

curl https://api.liquid.ai/openai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "lfm3-1.7b",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'