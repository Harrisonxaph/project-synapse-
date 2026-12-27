import subprocess
known = ["P1", "P2"]
assert [label for label in ["P2","P9"] if label not in known]==["P9"]
subprocess.run(['node','--input-type=module','-e',"""
import {generate,parseReply} from './rag.mjs'
import assert from 'node:assert/strict'
const context={evidence:[{id:'P2'}],messages:[{role:'user',content:'fixture'}]}
const request=async(url,opts)=>{
 assert.equal(url,'http://127.0.0.1:8080/v1/chat/completions')
 assert.equal(opts.redirect,'error')
 assert.deepEqual(JSON.parse(opts.body).messages,context.messages)
 return {ok:true,json:async()=>({choices:[{message:{content:JSON.stringify({answer:'fixture',citations:['P2','P9']})}}]})}
}
const response=await generate(context,'test',8080,null,request)
assert.deepEqual(response.missing,['P9'])
assert.throws(()=>parseReply({},[]))
await assert.rejects(generate({evidence:[]},'test',8080,null,request))
await assert.rejects(generate(context,'test',65536,null,request))
await assert.rejects(generate(context,'test',8080,AbortSignal.abort(),async(_,opts)=>opts.signal.throwIfAborted()))
await assert.rejects(generate(context,'test',8080,null,async()=>({ok:false,status:500})))
"""],check=True)
