// ===============================================
// AxForge - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://axforge.ai/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.axforge.ai/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'qwen3.8-27b',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();