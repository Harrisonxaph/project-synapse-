from ranking import rank
import json
import subprocess

for docs,term in [(['a a','a','a',''],'a'),(['dog','Dog'],'dog'),
                  (['月 月','月'],'月'),(['a','b'],'c'),(['__proto__'],'__proto__')]:
    expected=rank(docs,term)
    result=subprocess.check_output(['node','--input-type=module','-e',"""
    import {rank,lesson} from './ranking.mjs'
    import assert from 'node:assert/strict'
    const rows=rank(...JSON.parse(process.argv[1]))
    for(const r of rows)assert.equal(lesson(r).frames.at(-1).value,r.score)
    console.log(JSON.stringify(rows.filter(r=>r.score).map(r=>r.index)))
    """,json.dumps([docs,term])])
    assert json.loads(result)==expected
