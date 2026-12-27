# ===============================================
# UncensoredLabs - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://uncensoredlabs.dev/
# ===============================================

curl https://uncensoredlabs.dev/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "minimax-m3.1-flash",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'