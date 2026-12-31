// ===============================================
// NexRoute - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://nexroute.run/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://nexroute.run/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'granite-4.0-h-micro',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();