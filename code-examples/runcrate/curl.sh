# ===============================================
# Runcrate (free inference) - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.runcrate.ai/inference/free
# ===============================================

curl https://api.runcrate.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "openai/gpt-oss-120b",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'