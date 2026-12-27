# ===============================================
# CLoD - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://clod.io
# ===============================================

curl https://api.clod.io/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "clod/gemma-4-31b-it",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'