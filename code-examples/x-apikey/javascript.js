// ===============================================
// X-APIKEY - Code Example
// Free LLM API - https://free-llm.com
// Provider URL: https://x-apikey.com/free-token
// ===============================================

const apiKey = process.env.XAPIKEY_API_KEY;
if (!apiKey) throw new Error("Set XAPIKEY_API_KEY (get one at https://x-apikey.com/free-token)");

const res = await fetch("https://api.x-apikey.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model: "deepseek-v4.1-flash-1017",
    messages: [{ role: "user", content: "Hello from X-APIKEY" }],
  }),
});

if (!res.ok) throw new Error(`X-APIKEY ${res.status}: ${await res.text()}`);
const data = await res.json();
console.log(data.choices[0].message.content);
