# ===============================================
# TokenRouter - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://tokenrouter.com/models
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.tokenrouter.com/v1"
)

response = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash-1214-free",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)