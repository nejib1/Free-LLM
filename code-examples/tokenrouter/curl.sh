# ===============================================
# TokenRouter - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://tokenrouter.com/models
# ===============================================

curl https://api.tokenrouter.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "deepseek/deepseek-v4.1-flash-1214-free",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'