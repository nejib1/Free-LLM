# ===============================================
# CLoD - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://clod.io
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.clod.io/v1"
)

response = client.chat.completions.create(
    model="clod/gemma-4-31b-it",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)