// ===============================================
// Runcrate (free inference) - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://www.runcrate.ai/inference/free
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.runcrate.ai/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'openai/gpt-oss-120b',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();