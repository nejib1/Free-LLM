# ===============================================
# AetherComputee - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://aethercomputee.com/
# ===============================================

curl https://api.aethercomputee.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "deepseek-v4.1-flash",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'