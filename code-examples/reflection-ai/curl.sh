# ===============================================
# Reflection AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://platform.reflection.ai/
# ===============================================

curl https://api.reflection.ai/openai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "Beam-1.0-501B-A23B",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'