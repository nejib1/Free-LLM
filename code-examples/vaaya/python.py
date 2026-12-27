# ===============================================
# Vaaya - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://vaaya.ai/free-llm-api
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://vaaya.ai/api/llm/v1"
)

response = client.chat.completions.create(
    model="vaaya/free",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)