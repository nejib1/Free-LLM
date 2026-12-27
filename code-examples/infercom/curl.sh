# ===============================================
# Infercom - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://infercom.ai
# ===============================================

curl https://api.infercom.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-oss-120b",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'