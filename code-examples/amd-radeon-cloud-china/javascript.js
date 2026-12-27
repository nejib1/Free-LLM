// ===============================================
// AMD Radeon Cloud (Token Factory) - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://developer.amd.com.cn/radeon/tokenfactory
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://developer.amd.com.cn/radeon/api/v1'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'GLM-5.3-Flash',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();