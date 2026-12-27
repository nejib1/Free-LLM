# ===============================================
# Nous Portal - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://portal.nousresearch.com
# ===============================================

curl https://inference-api.nousresearch.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "upstage/solar-mini-4-5:free",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'