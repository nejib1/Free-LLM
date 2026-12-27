// ===============================================
// Nous Portal - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://portal.nousresearch.com
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://inference-api.nousresearch.com/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'upstage/solar-mini-4-5:free',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();