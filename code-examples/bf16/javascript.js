// ===============================================
// BF16 - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://bf16.ai/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.bf16.ai/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'deepseek/deepseek-v4.1-flash-uncensored',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();