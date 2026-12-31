# ===============================================
# Arka (BuildItOmi) - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://arka.builditomi.com/
# ===============================================

curl https://api.builditomi.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "arka-1.3-max",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'