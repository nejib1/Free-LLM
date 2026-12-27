// ===============================================
// OakLM - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://oaklm.com/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.oaklm.com/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'deepseek-flash-4.1-cyber',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();