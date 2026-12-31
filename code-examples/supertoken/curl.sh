# ===============================================
# SuperToken - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://supertoken.id/
# ===============================================

curl https://api.supertoken.id/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "supertoken/deepseek-v4.1-flash-1214",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'