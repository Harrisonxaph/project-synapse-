from rerank import rerank
import json,subprocess
for limit in [1,2,5]:
    docs=['ball puppy','puppy ball','puppy ball dog','ball']
    expected=rerank(docs,'puppy ball',limit)
    js="""import {rerank} from './rerank.mjs'
    const [docs,k]=JSON.parse(process.argv[1])
    console.log(JSON.stringify(rerank(docs.map((text,index)=>({text,index,score:1})),'puppy ball',k,true).pairs.map(p=>[p.index,p.phrase])))"""
    result=json.loads(subprocess.check_output(['node','--input-type=module','-e',js,json.dumps([docs,limit])]))
    assert list(map(tuple,result))==expected
