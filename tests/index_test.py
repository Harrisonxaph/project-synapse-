import subprocess
subprocess.run(['node','--input-type=module','-e',"""
import {build,lookup,valid} from './indexing.mjs'
import assert from 'node:assert/strict'
const docs=['moon','dog','dog','unknown'].map((text,id)=>({text,id,version:1,format:id===1?'txt':'paste'}))
const rows=build(docs)
assert.deepEqual(lookup('dog',docs,rows).map(x=>x.doc.id),[1,2,0])
assert.deepEqual(lookup('dog',docs,rows,'txt').map(x=>x.doc.id),[1])
assert(!valid(docs.slice(1),rows))
assert(!valid(docs,[{...rows[0],version:2},...rows.slice(1)]))
assert(!valid(docs,rows.slice(0,2)))
"""],check=True)
