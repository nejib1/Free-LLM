# ===============================================
# AMD Token Lab - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://notebooks.amd.com/tokenlab
# ===============================================

curl https://api.tokenlab.amd.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "Gemma-4-31B-IT",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'