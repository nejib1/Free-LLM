# ===============================================
# X-APIKEY - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://x-apikey.com/free-token
# ===============================================

curl https://api.x-apikey.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $XAPIKEY_API_KEY" \
  -d '{
    "model": "deepseek-v4.1-flash-1017",
    "messages": [
      {"role": "user", "content": "Hello from X-APIKEY"}
    ]
  }'
