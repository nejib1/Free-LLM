# ===============================================
# LG EXAONE - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://docs.exaone.ai/en
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.exaone.ai/v1"
)

response = client.chat.completions.create(
    model="k-exaone",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)