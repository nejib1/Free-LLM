# ===============================================
# AMD Token Lab - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://notebooks.amd.com/tokenlab
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.tokenlab.amd.com/v1"
)

response = client.chat.completions.create(
    model="Gemma-4-31B-IT",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)