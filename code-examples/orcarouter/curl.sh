# ===============================================
# OrcaRouter - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.orcarouter.ai/
# ===============================================

curl https://api.orcarouter.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "z-ai/glm-5.3-flash-free",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'