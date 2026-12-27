// ===============================================
// Heli - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://getheli.ru/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://getheli.ru/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'z-ai/glm-5.3:free',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();