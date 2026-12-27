# ===============================================
# FreeInference - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://freeinference.org
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_FREEINFERENCE_KEY",
    base_url="https://freeinference.org/v1"
)

response = client.chat.completions.create(
    model="deepseek-v4-flash",
    messages=[
        {"role": "user", "content": "Give me three tips for writing clean code."}
    ]
)

print(response.choices[0].message.content)