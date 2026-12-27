# ===============================================
# AxForge - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://axforge.ai/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.axforge.ai/v1"
)

response = client.chat.completions.create(
    model="qwen3.8-27b",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)