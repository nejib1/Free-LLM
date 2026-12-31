# ===============================================
# Reflection AI - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://platform.reflection.ai/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.reflection.ai/openai/v1"
)

response = client.chat.completions.create(
    model="Beam-1.0-501B-A23B",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)