# ===============================================
# Ant Digital DTMaaS - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://maas.antdigital.com/
# ===============================================

curl https://maas-api.antdigital.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "qwen3.6-plus",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'