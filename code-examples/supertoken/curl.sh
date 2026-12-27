# ===============================================
# SuperToken - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://std.ai.id/
# ===============================================

curl https://std.ai.id/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "st/deepseek-v4.1-flash-free",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'