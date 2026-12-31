// ===============================================
// LG EXAONE - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://docs.exaone.ai/en
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.exaone.ai/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'k-exaone',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();