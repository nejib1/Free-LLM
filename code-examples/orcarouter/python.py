# ===============================================
# OrcaRouter - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://www.orcarouter.ai/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.orcarouter.ai/v1"
)

response = client.chat.completions.create(
    model="z-ai/glm-5.3-flash-free",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)