# ===============================================
# SuperToken - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://std.ai.id/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://std.ai.id/v1"
)

response = client.chat.completions.create(
    model="st/deepseek-v4.1-flash-free",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)