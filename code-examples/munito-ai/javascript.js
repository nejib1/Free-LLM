// ===============================================
// Munito AI - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://munito.ai
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.munito.ai/inference/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'deepseek-ai/deepseek-v4.1-flash-1214',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();