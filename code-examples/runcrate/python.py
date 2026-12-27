# ===============================================
# Runcrate (free inference) - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.runcrate.ai/inference/free
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.runcrate.ai/v1"
)

response = client.chat.completions.create(
    model="openai/gpt-oss-120b",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)