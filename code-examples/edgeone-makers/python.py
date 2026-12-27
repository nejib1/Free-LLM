# ===============================================
# EdgeOne Makers Models - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://pages.edgeone.ai/use-cases/free-llm-api
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ai-gateway.edgeone.link/v1"
)

response = client.chat.completions.create(
    model="@makers/hy4",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)