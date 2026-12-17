import test from 'node:test'; import assert from 'node:assert';
import {spawn} from 'node:child_process'; import fs from 'node:fs';
const calc=new URL('../demo/calc.mjs',import.meta.url);
const seeded='export const add=(a,b)=>a-b; // seeded bug: should add\n';
test('fix loop: failing test -> patch -> green, then restore seeded bug',async()=>{
 fs.writeFileSync(calc,seeded);
 const port=18787;
 const srv=spawn('node',['server.mjs'],{cwd:new URL('..',import.meta.url),env:{...process.env,PORT:String(port)}});
 try{
  await new Promise(r=>srv.stdout.once('data',r));
  const res=await fetch(`http://127.0.0.1:${port}/api/fix`,{method:'POST'});
  assert.equal(res.status,200);
  const body=await res.json();
  assert.equal(body.before,false); assert.equal(body.after,true);
  assert.match(fs.readFileSync(calc,'utf8'),/a\+b/);
  const nf=await fetch(`http://127.0.0.1:${port}/nope`);
  assert.equal(nf.status,404);
 } finally { srv.kill(); fs.writeFileSync(calc,seeded); }
});
