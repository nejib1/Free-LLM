# ===============================================
# X-APIKEY - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://x-apikey.com/free-token
# ===============================================

import os
import urllib.request
import json

api_key = os.environ.get("XAPIKEY_API_KEY", "YOUR_XAPIKEY_API_KEY")
req = urllib.request.Request(
    "https://api.x-apikey.com/v1/chat/completions",
    headers={
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
    },
    data=json.dumps(
        {
            "model": "deepseek-v4.1-flash-1017",
            "messages": [{"role": "user", "content": "Hello from X-APIKEY"}],
        }
    ).encode(),
)
with urllib.request.urlopen(req, timeout=30) as resp:
    data = json.loads(resp.read())
print(data["choices"][0]["message"]["content"])
