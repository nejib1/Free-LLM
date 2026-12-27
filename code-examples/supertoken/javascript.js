// ===============================================
// SuperToken - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://std.ai.id/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://std.ai.id/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'st/deepseek-v4.1-flash-free',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();