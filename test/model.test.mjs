import test from 'node:test'; import assert from 'node:assert';
import {proposePatch} from '../model.mjs';
test('no key = no Nexus claim',async()=>{
  const r=await proposePatch({issue:'add broken',source:'a-b'},{});
  assert.equal(r.ok,false); assert.equal(r.nexusUsed,false);
});
test('mock Fireworks call returns patch + usage',async()=>{
  const fake=async(url,opts)=>{
    assert.match(url,/chat\/completions$/);
    assert.equal(opts.headers.authorization,'Bearer test-key');
    const body=JSON.parse(opts.body); assert.match(body.model,/accounts\/fireworks\/models\//);
    return {ok:true,json:async()=>({choices:[{message:{content:'- a-b\n+ a+b'}}],usage:{prompt_tokens:10,completion_tokens:5,total_tokens:15}})};
  };
  const r=await proposePatch({issue:'add broken',source:'a-b'},{FIREWORKS_API_KEY:'test-key'},fake);
  assert.equal(r.ok,true); assert.equal(r.nexusUsed,true); assert.equal(r.usage.total_tokens,15);
});
