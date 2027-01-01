# ===============================================
# Adaption - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://docs.adaptionlabs.ai/inference-stacks/models/
# ===============================================

curl https://api.prod.adaptionlabs.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "glm-5.3-flash",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'