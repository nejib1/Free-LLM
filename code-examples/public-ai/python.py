# ===============================================
# Public AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://platform.publicai.co/docs
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.publicai.co/v1"
)

response = client.chat.completions.create(
    model="swiss-ai/apertus-v1.5-70b",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)