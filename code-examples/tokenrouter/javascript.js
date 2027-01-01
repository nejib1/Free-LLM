// ===============================================
// TokenRouter - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://tokenrouter.com/models
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.tokenrouter.com/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'deepseek/deepseek-v4.1-flash-1214-free',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();