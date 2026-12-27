# ===============================================
# FLOPMesh - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://flopmesh.com/broker
# ===============================================

curl https://api.flopmesh.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "qwen/qwen3-14b",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'