import math,json,subprocess
from vectors import compare,arrays
for a,b in [([3,4],[6,8]),([0,0],[1,1]),([1,-1],[-1,1]),([1,2,3],[0,1,2])]:
    js="""import {measure} from './vectors.mjs'
    const {dot,cosine,distance}=measure(...JSON.parse(process.argv[1]))
    console.log(JSON.stringify([dot,cosine,distance]))"""
    values=json.loads(subprocess.check_output(['node','--input-type=module','-e',js,json.dumps([a,b])]))
    for expected in [arrays(a,b),compare(a,b)]:
        for x,y in zip(values,expected,strict=True):
            assert (x is None and y is None) or math.isclose(x,y)
subprocess.run(['node','--input-type=module','-e',"""
import {measure} from './vectors.mjs'
import assert from 'node:assert/strict'
assert.throws(()=>measure([1],[1,2]))
"""],check=True)
