# ===============================================
# KRAFTON Raon - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://raon.krafton.ai/en/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://raon-api.krafton.ai/v1"
)

response = client.chat.completions.create(
    model="raon-1-mini",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)