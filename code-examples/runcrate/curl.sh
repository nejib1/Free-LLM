# ===============================================
# Runcrate - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.runcrate.ai/inference/pricing
# ===============================================

curl https://api.runcrate.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "Qwen/Qwen3.8-Flash",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'