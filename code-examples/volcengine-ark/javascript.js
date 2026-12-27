// ===============================================
// Volcengine Ark (ByteDance Doubao) - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://www.volcengine.com/product/ark
// ===============================================

import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'YOUR_API_KEY',
    baseURL: 'https://ark.cn-beijing.volces.com/api/v3'
});

async function main() {
    const response = await client.chat.completions.create({
        model: 'doubao-seed-2-1-pro-260915',
        messages: [
            { role: 'user', content: 'Hello, how are you?' }
        ]
    });
    
    console.log(response.choices[0].message.content);
}

main();