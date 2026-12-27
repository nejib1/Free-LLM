// ===============================================
// Architect Inference - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://architect.co/inference/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://router.inference.ai.exchange/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'gpt-oss-120b',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();