// ===============================================
// Liquid AI - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://www.liquid.ai/api
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.liquid.ai/openai/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'lfm3-1.7b',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();