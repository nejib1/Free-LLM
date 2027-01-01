# ===============================================
# Adaption - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://docs.adaptionlabs.ai/inference-stacks/models/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.prod.adaptionlabs.ai/api/v1"
)

response = client.chat.completions.create(
    model="glm-5.3-flash",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)