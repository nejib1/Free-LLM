# ===============================================
# Baichuan AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://platform.baichuan-ai.com/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.baichuan-ai.com/v1"
)

response = client.chat.completions.create(
    model="Baichuan-M3-Plus",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)