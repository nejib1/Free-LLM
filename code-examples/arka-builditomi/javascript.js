// ===============================================
// Arka (BuildItOmi) - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://arka.builditomi.com/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.builditomi.com/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'arka-1.2-max',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();