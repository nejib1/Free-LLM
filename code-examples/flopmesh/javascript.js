// ===============================================
// FLOPMesh - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://flopmesh.com/broker
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.flopmesh.com/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'qwen/qwen3-14b',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();