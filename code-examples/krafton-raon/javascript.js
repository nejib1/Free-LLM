// ===============================================
// KRAFTON Raon - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://raon.krafton.ai/en/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://raon-api.krafton.ai/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'raon-1-mini',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();