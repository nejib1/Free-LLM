// ===============================================
// Baichuan AI - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://platform.baichuan-ai.com/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.baichuan-ai.com/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'Baichuan-M3-Plus',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();