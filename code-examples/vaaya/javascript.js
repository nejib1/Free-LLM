// ===============================================
// Vaaya - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://vaaya.ai/free-llm-api
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://vaaya.ai/api/llm/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'vaaya/free',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();