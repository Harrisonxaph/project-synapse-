import subprocess
subprocess.run(['node','--input-type=module','-e',"""
import {experiment} from './capstone.mjs'
import assert from 'node:assert/strict'
const docs=['indie labrador','moon'].map((text,id)=>({id,version:1,text}))
const config={mode:'word',size:3,overlap:0,weight:.5,k:1,budget:5,prefer:false,q:'puppy'}
const result=experiment(docs,[0],config)
assert.equal(result.baseline.metrics.hit,0)
assert.equal(result.revised.metrics.hit,1)
assert.equal(result.difference,1)
assert.throws(()=>experiment(docs,[],config))
"""],check=True)
