// Fireworks open-weight model integration (OpenAI-compatible).
// Nexus usage is only claimed when a real call succeeds with the user's key.
export async function proposePatch({issue, filePath='demo/calc.mjs', source, testOutput=''}, env=process.env, fetchFn=fetch){
  const key=env.FIREWORKS_API_KEY;
  if(!key) return {ok:false,error:'FIREWORKS_API_KEY not set',nexusUsed:false};
  const model=env.FIREWORKS_MODEL||'accounts/fireworks/models/glm-5p3-flash';
  const base=(env.FIREWORKS_BASE_URL||'https://api.fireworks.ai/inference/v1').replace(/\/$/,'');
  const t0=Date.now();
  const res=await fetchFn(`${base}/chat/completions`,{method:'POST',headers:{'content-type':'application/json',authorization:`Bearer ${key}`},body:JSON.stringify({model,temperature:0.1,max_tokens:1200,messages:[
    {role:'system',content:'You are Patch Relay. Return ONLY a unified diff patch that fixes the issue. No explanation.'},
    {role:'user',content:`Issue:\n${issue}\n\nFile: ${filePath}\nSource:\n${source}\n\nFailing test output:\n${testOutput}`}
  ]})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok) return {ok:false,status:res.status,error:data?.error?.message||'Fireworks request failed',nexusUsed:false,model,ms:Date.now()-t0};
  return {ok:true,nexusUsed:true,model,patch:data.choices?.[0]?.message?.content||'',usage:data.usage||null,ms:Date.now()-t0};
}
