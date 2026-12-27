# ===============================================
# Inpherio - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://inpherio.co.uk/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://inpherio.co.uk/v1"
)

response = client.chat.completions.create(
    model="qwen3.5:2b",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)