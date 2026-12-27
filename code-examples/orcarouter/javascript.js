// ===============================================
// OrcaRouter - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://www.orcarouter.ai/
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://api.orcarouter.ai/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'z-ai/glm-5.3-flash-free',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();