// ===============================================
// Anti-Refusal - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://antirefusal.com/en/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.antirefusal.com/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'deepseek-v4.1-flash-uncensored',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();