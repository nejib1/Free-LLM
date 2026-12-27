# ===============================================
# Volcengine Ark (ByteDance Doubao) - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.volcengine.com/product/ark
# ===============================================

curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "doubao-seed-2-1-pro-260915",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'