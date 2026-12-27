import math
import json
import subprocess
from bm25 import score

for docs in [[],['',''],['a a a b d','a','b','c'],['a','a','a'],['','a']]:
    for k,b in [(0,1),(1.2,.75),(3,0)]:
        args=[docs,'a a b x',k,b]
        js="""import {lexical} from './bm25.mjs'
        console.log(JSON.stringify(lexical(...JSON.parse(process.argv[1])).map(r=>r.bm25)))"""
        values=json.loads(subprocess.check_output(['node','--input-type=module','-e',js,json.dumps(args)]))
        assert all(math.isclose(x,y) for x,y in zip(values,score(*args),strict=True))
