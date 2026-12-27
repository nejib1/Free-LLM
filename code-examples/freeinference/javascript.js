// ===============================================
// FreeInference - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://freeinference.org
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_FREEINFERENCE_KEY',
  baseURL: 'https://freeinference.org/v1'
});

const response = await client.chat.completions.create({
  model: 'deepseek-v4-flash',
  messages: [
    { role: 'user', content: 'Give me three tips for writing clean code.' }
  ]
});

console.log(response.choices[0].message.content);