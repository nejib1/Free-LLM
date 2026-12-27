# ===============================================
# KRAFTON Raon - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://raon.krafton.ai/en/
# ===============================================

curl https://raon-api.krafton.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "raon-1-mini",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'