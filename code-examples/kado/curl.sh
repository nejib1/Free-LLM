# ===============================================
# Kado - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://kado.so/
# ===============================================

curl https://api.kado.so/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "kado",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'