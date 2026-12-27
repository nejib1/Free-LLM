# ===============================================
# Baichuan AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://platform.baichuan-ai.com/
# ===============================================

curl https://api.baichuan-ai.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "Baichuan-M3-Plus",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'