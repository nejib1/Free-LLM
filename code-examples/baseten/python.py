# ===============================================
# Baseten - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.baseten.co/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://inference.baseten.co/v1"
)

response = client.chat.completions.create(
    model="zai-org/GLM-5.3",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)