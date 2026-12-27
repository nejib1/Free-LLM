# ===============================================
# DropRouter - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://droprouter.com/
# ===============================================

curl https://droprouter.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "qwen3-coder",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'