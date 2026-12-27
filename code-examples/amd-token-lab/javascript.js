// ===============================================
// AMD Token Lab - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://notebooks.amd.com/tokenlab
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.tokenlab.amd.com/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'Gemma-4-31B-IT',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();