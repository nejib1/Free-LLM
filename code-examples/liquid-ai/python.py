# ===============================================
# Liquid AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.liquid.ai/api
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.liquid.ai/openai/v1"
)

response = client.chat.completions.create(
    model="lfm3-1.7b",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)