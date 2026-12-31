# ===============================================
# LG EXAONE - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://docs.exaone.ai/en
# ===============================================

curl https://api.exaone.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "k-exaone",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'