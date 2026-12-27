# ===============================================
# AxForge - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://axforge.ai/
# ===============================================

curl https://api.axforge.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "qwen3.8-27b",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'