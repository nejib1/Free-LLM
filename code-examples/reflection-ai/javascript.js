// ===============================================
// Reflection AI - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://platform.reflection.ai/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.reflection.ai/openai/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'Beam-1.0-501B-A23B',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();