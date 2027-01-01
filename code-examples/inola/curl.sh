# ===============================================
# Inola - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://inola.ai/
# ===============================================

curl https://api.inola.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "decider-mini",
    "messages": [
      {"role": "system", "content": "Is the customer asking for money back?"},
      {"role": "user", "content": "I was charged twice for my order. Please refund one payment."}
    ]
  }'