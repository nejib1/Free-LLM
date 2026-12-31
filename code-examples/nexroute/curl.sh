# ===============================================
# NexRoute - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://nexroute.run/
# ===============================================

curl https://nexroute.run/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "granite-4.0-h-micro",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'