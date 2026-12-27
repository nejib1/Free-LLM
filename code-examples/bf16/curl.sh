# ===============================================
# BF16 - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://bf16.ai/
# ===============================================

curl https://api.bf16.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "deepseek/deepseek-v4.1-flash-uncensored",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'