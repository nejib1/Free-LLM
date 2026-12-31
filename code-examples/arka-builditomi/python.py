# ===============================================
# Arka (BuildItOmi) - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://arka.builditomi.com/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.builditomi.com/v1"
)

response = client.chat.completions.create(
    model="arka-1.3-max",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)