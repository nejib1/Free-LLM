"""A private ChatGPT-style web chat on free LLM APIs, in one file.

Run:  python server.py          then open http://localhost:8080
Env:  FREE_LLM_BASE_URL, FREE_LLM_API_KEY, FREE_LLM_MODEL, PORT (default 8080),
      CHAT_PASSWORD (optional: asks for it before chatting, for when you expose it)

Streaming answers, Markdown, conversation kept in the browser only (localStorage).
"""
import json
import os
import secrets

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import HTMLResponse, StreamingResponse
from openai import AsyncOpenAI

client = AsyncOpenAI(
    base_url=os.environ.get("FREE_LLM_BASE_URL", "http://localhost:4000/v1"),
    api_key=os.environ.get("FREE_LLM_API_KEY", "missing-key"),
)
MODEL = os.environ.get("FREE_LLM_MODEL", "auto")
PASSWORD = os.environ.get("CHAT_PASSWORD", "")
app = FastAPI()


@app.post("/api/chat")
async def chat(req: Request):
    body = await req.json()
    if PASSWORD and not secrets.compare_digest(str(body.get("password", "")), PASSWORD):
        raise HTTPException(401, "wrong password")
    messages = [m for m in body.get("messages", []) if m.get("role") in ("user", "assistant")][-30:]

    async def gen():
        try:
            stream = await client.chat.completions.create(model=MODEL, messages=messages, stream=True)
            async for chunk in stream:
                if chunk.choices and chunk.choices[0].delta.content:
                    yield json.dumps({"t": chunk.choices[0].delta.content}) + "\n"
        except Exception as e:
            yield json.dumps({"error": str(e)[:300]}) + "\n"

    return StreamingResponse(gen(), media_type="application/x-ndjson")


@app.get("/", response_class=HTMLResponse)
async def index():
    return PAGE.replace("__MODEL__", MODEL).replace("__PW__", "true" if PASSWORD else "false")


PAGE = """<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Free chat</title>
<script src="https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js"></script>
<style>
:root{--bg:#fff;--fg:#111;--muted:#666;--me:#eef2ff;--line:#e5e7eb;--acc:#4f46e5}
@media(prefers-color-scheme:dark){:root{--bg:#0f1115;--fg:#e8e8ea;--muted:#9aa;--me:#1e2240;--line:#2a2d35;--acc:#818cf8}}
*{box-sizing:border-box}body{margin:0;font:16px/1.55 system-ui,sans-serif;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;height:100vh}
header{padding:10px 16px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center}
header small{color:var(--muted)}#log{flex:1;overflow:auto;padding:16px;max-width:820px;width:100%;margin:0 auto}
.m{padding:10px 14px;border-radius:12px;margin:8px 0;overflow-x:auto}.user{background:var(--me);margin-left:15%}
.m pre{background:rgba(127,127,127,.12);padding:10px;border-radius:8px;overflow:auto}
form{display:flex;gap:8px;padding:12px 16px;border-top:1px solid var(--line);max-width:820px;width:100%;margin:0 auto}
textarea{flex:1;resize:none;font:inherit;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--fg)}
button{font:inherit;border:0;border-radius:10px;padding:0 16px;background:var(--acc);color:#fff;cursor:pointer}
#clear{background:none;color:var(--muted);padding:4px 8px}
</style></head><body>
<header><b>Free chat</b><span><small>__MODEL__</small> <button id="clear">New chat</button></span></header>
<div id="log"></div>
<form id="f"><textarea id="q" rows="2" placeholder="Message… (Enter to send, Shift+Enter for a new line)"></textarea><button>Send</button></form>
<script>
const NEEDS_PW=__PW__;let pw=sessionStorage.getItem('pw')||'';
let msgs=[];try{msgs=JSON.parse(localStorage.getItem('chat')||'[]')}catch(e){}
const log=document.getElementById('log'),q=document.getElementById('q');
function render(){log.innerHTML='';for(const m of msgs){const d=document.createElement('div');d.className='m '+m.role;
d.innerHTML=m.role==='user'?'':marked.parse(m.content);if(m.role==='user')d.textContent=m.content;log.appendChild(d)}log.scrollTop=log.scrollHeight}
function save(){try{localStorage.setItem('chat',JSON.stringify(msgs.slice(-60)))}catch(e){}}
async function send(text){
  if(NEEDS_PW&&!pw){pw=prompt('Password')||'';sessionStorage.setItem('pw',pw)}
  msgs.push({role:'user',content:text});const a={role:'assistant',content:''};msgs.push(a);render();
  const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:msgs.slice(0,-1),password:pw})});
  if(r.status===401){pw='';sessionStorage.removeItem('pw');a.content='_Wrong password._';render();return}
  const rd=r.body.getReader(),dec=new TextDecoder();let buf='';
  for(;;){const {value,done}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});
    let i;while((i=buf.indexOf('\\n'))>=0){const line=buf.slice(0,i);buf=buf.slice(i+1);if(!line)continue;
      const j=JSON.parse(line);a.content+=j.t||(j.error?'\\n\\n_Error: '+j.error+'_':'');log.lastChild.innerHTML=marked.parse(a.content);log.scrollTop=log.scrollHeight}}
  save()}
document.getElementById('f').onsubmit=e=>{e.preventDefault();const t=q.value.trim();if(t){q.value='';send(t)}};
q.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();document.getElementById('f').requestSubmit()}};
document.getElementById('clear').onclick=()=>{msgs=[];save();render()};render();
</script></body></html>"""

if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host=os.environ.get("HOST", "127.0.0.1"), port=int(os.environ.get("PORT", "8080")))
