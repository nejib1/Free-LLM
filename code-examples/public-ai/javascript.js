// ===============================================
// Public AI - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://platform.publicai.co/docs
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.publicai.co/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'swiss-ai/apertus-v1.5-70b',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();