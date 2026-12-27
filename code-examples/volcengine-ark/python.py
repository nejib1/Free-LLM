# ===============================================
# Volcengine Ark (ByteDance Doubao) - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.volcengine.com/product/ark
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ark.cn-beijing.volces.com/api/v3"
)

response = client.chat.completions.create(
    model="doubao-seed-2-1-pro-260915",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)