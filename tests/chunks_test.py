from chunks import spans
import json
import subprocess
cases=[]
for text in ['🎾 Indie runs. Hi!\n\nMoon rocks','a b c d e','\n','A. B?\r\n\r\nC.','']:
    for mode in ['word','sentence','paragraph']:
        for size,overlap in [(1,0),(3,1),(2,1),(5,0)]:
            cases.append([text,mode,size,overlap,spans(text,mode,size,overlap)])
subprocess.run(['node','--input-type=module','-e',"""
import {chunk} from './chunks.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
for(const [text,mode,size,overlap,expected] of JSON.parse(fs.readFileSync(0))){
 const {chunks}=chunk({text,id:'document',version:2},mode,size,overlap)
 assert.deepEqual(chunks.map(c=>[c.start,c.end]),expected)
 assert.equal(new Set(chunks.map(c=>c.id)).size,chunks.length)
 for(const c of chunks)assert.equal(c.text,Array.from(text).slice(c.start,c.end).join(''))
}
assert.throws(()=>chunk({text:'a'},'word',2,2))
"""],input=json.dumps(cases).encode(),check=True)
