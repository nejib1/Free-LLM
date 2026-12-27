# ===============================================
# TensorNet App - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://api.tensornet.app/
# ===============================================

curl https://api.tensornet.app/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "qwen/qwen3-14b",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'