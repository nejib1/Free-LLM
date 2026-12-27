# ===============================================
# Inpherio - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://inpherio.co.uk/
# ===============================================

curl https://inpherio.co.uk/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "qwen3.5:2b",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'