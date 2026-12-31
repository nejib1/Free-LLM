# ===============================================
# NexRoute - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://nexroute.run/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://nexroute.run/v1"
)

response = client.chat.completions.create(
    model="granite-4.0-h-micro",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)