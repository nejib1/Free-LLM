# ===============================================
# TrueOpen - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://platform.trueopen.ai/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://llm.trueopen.ai/v1"
)

response = client.chat.completions.create(
    model="huihui-ai/huihui-qwen3.8-27b-abliterated",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)