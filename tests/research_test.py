import subprocess
subprocess.run(['node','--input-type=module','-e',"""
import {research} from './research.mjs'
import assert from 'node:assert/strict'
const config={q:'moon',mode:'word',size:2,overlap:0,k:1,budget:1,weight:1,prefer:true}
const docs=[{id:'id',version:1,text:'rocket moon robot'}]
const result=research(docs,config)
assert.equal(result.results[0].source,'id')
assert.equal(result.passageCount,2)
assert.equal(result.context.evidence[0].truncated,true)
assert.throws(()=>research(docs,{...config,q:' '}))
"""],check=True)
