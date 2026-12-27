// ===============================================
// EdgeOne Makers Models - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://pages.edgeone.ai/use-cases/free-llm-api
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://ai-gateway.edgeone.link/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: '@makers/hy4',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();