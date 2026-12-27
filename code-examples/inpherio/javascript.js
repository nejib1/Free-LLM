// ===============================================
// Inpherio - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://inpherio.co.uk/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://inpherio.co.uk/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'qwen3.5:2b',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();