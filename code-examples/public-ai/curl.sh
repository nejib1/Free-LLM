# ===============================================
# Public AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://platform.publicai.co/docs
# ===============================================

curl https://api.publicai.co/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "swiss-ai/apertus-v1.5-70b",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'