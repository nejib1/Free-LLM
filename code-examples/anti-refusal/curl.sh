# ===============================================
# Anti-Refusal - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://antirefusal.com/en/
# ===============================================

curl https://api.antirefusal.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "deepseek-v4.1-flash-uncensored",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'