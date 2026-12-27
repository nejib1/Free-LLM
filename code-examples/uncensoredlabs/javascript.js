// ===============================================
// UncensoredLabs - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://uncensoredlabs.dev/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://uncensoredlabs.dev/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'minimax-m3.1-flash',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();