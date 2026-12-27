# ===============================================
# Architect Inference - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://architect.co/inference/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://router.inference.ai.exchange/v1"
)

response = client.chat.completions.create(
    model="gpt-oss-120b",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)