# ===============================================
# AMD Radeon Cloud (Token Factory) - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://developer.amd.com.cn/radeon/tokenfactory
# ===============================================

curl https://developer.amd.com.cn/radeon/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "GLM-5.3-Flash",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'