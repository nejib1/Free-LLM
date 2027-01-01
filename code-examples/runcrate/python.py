# ===============================================
# Runcrate - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.runcrate.ai/inference/pricing
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.runcrate.ai/v1"
)

response = client.chat.completions.create(
    model="Qwen/Qwen3.8-Flash",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)