# ===============================================
# OakLM - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://oaklm.com/
# ===============================================

curl https://api.oaklm.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "deepseek-flash-4.1-cyber",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'