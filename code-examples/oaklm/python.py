# ===============================================
# OakLM - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://oaklm.com/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.oaklm.com/v1"
)

response = client.chat.completions.create(
    model="deepseek-v4.1-flash-1214",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)