# ===============================================
# Baseten - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.baseten.co/
# ===============================================

curl https://inference.baseten.co/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "zai-org/GLM-5.3",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'