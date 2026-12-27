// ===============================================
// Baseten - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://www.baseten.co/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://inference.baseten.co/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'zai-org/GLM-5.3',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();