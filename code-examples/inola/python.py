# ===============================================
# Inola - Code Example
# Free LLM API - https://free-llm.com
# Provider URL: https://inola.ai/
# ===============================================

from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://api.inola.ai/v1"
)

# Inola answers closed questions about a text: the system message is the question,
# the user message is the document. The answer is "yes" or "no".
response = client.chat.completions.create(
    model="decider-mini",
    messages=[
        {"role": "system", "content": "Is the customer asking for money back?"},
        {"role": "user", "content": "I was charged twice for my order. Please refund one payment."}
    ]
)

print(response.choices[0].message.content)