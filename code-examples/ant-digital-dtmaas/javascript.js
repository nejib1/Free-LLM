// ===============================================
// Ant Digital DTMaaS - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://maas.antdigital.com/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://maas-api.antdigital.com/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'qwen3.6-plus',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();