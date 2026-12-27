# ===============================================
# AMD Radeon Cloud (Token Factory) - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://developer.amd.com.cn/radeon/tokenfactory
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://developer.amd.com.cn/radeon/api/v1"
)

response = client.chat.completions.create(
    model="GLM-5.3-Flash",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)