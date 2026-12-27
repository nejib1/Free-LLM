# ===============================================
# TensorNet App - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://api.tensornet.app/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.tensornet.app/v1"
)

response = client.chat.completions.create(
    model="qwen/qwen3-14b",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)