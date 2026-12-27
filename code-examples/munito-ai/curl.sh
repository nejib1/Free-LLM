# ===============================================
# Munito AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://munito.ai
# ===============================================

curl https://api.munito.ai/inference/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "deepseek-ai/deepseek-v4.1-flash-1214",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'