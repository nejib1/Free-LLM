// ===============================================
// Adaption - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://docs.adaptionlabs.ai/inference-stacks/models/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.prod.adaptionlabs.ai/api/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'glm-5.3-flash',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();