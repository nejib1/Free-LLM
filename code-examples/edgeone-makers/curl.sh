# ===============================================
# EdgeOne Makers Models - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://pages.edgeone.ai/use-cases/free-llm-api
# ===============================================

curl https://ai-gateway.edgeone.link/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "@makers/hy4",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'