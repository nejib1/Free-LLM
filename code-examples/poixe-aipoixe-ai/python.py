# ===============================================
# Poixe AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://poixe.com/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.poixe.com/v1"
)

response = client.chat.completions.create(
    model="gpt-4o-mini:free",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)