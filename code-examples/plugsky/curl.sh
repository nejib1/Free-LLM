# ===============================================
# Plugsky - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://plugsky.com/
# ===============================================

curl https://api.plugsky.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "plugsky-micro",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'