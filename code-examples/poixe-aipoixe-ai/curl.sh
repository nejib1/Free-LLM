# ===============================================
# Poixe AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://poixe.com/
# ===============================================

curl https://api.poixe.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o-mini:free",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'