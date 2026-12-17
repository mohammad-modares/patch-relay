import http from 'node:http'; import {proposePatch} from './model.mjs'; import fs from 'node:fs'; import {execFile} from 'node:child_process';
const run=(cmd,args)=>new Promise(r=>{const env={...process.env};delete env.NODE_TEST_CONTEXT;execFile(cmd,args,{cwd:new URL('.',import.meta.url),env},(e,so,se)=>r({ok:!e,out:so+se}));});
http.createServer(async(req,res)=>{
 if(req.url==='/api/propose'&&req.method==='POST'){
  let raw=''; for await(const c of req) raw+=c;
  let body={}; try{body=JSON.parse(raw||'{}')}catch{}
  const source=body.source||fs.readFileSync(new URL('./demo/calc.mjs',import.meta.url),'utf8');
  const r=await proposePatch({issue:body.issue||'Fix the failing test',filePath:body.filePath,source,testOutput:body.testOutput});
  res.writeHead(r.ok?200:503,{'content-type':'application/json'}); return res.end(JSON.stringify(r));
 }
 if(req.url==='/api/fix'&&req.method==='POST'){
  const t0=Date.now(); const before=await run('node',['--test','demo/calc.test.mjs']);
  // Deterministic seeded-demo patcher. Nexus model integration plugs in here once activation arrives; no Nexus claim made yet.
  let src=fs.readFileSync(new URL('./demo/calc.mjs',import.meta.url),'utf8');
  const patched=src.replace('a-b','a+b'); fs.writeFileSync(new URL('./demo/calc.mjs',import.meta.url),patched);
  const after=await run('node',['--test','demo/calc.test.mjs']);
  res.writeHead(200,{'content-type':'application/json'});
  return res.end(JSON.stringify({before:before.ok,after:after.ok,ms:Date.now()-t0,patch:'- a-b\n+ a+b',log:after.out}));
 }
 if(req.url!=='/'&&req.url!=='/index.html'){res.writeHead(404,{'content-type':'text/plain'});return res.end('not found');}
 res.writeHead(200,{'content-type':'text/html'});
 res.end(fs.readFileSync(new URL('./public/index.html',import.meta.url)));
}).listen(process.env.PORT||8787,()=>console.log('Patch Relay http://localhost:'+(process.env.PORT||8787)));
