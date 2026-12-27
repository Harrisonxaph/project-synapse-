import json,subprocess,math
from hybrid import fuse
for rows in [[],[[0,0]],[[1,1],[1,1]],[[0,1],[3,0],[1,.5]]]:
    for weight in [0,.5,1]:
        for method in ['rrf','weighted']:
            js="""import {fuse} from './hybrid.mjs'
            const [rows,w,m]=JSON.parse(process.argv[1])
            const out=fuse(rows.map(([keyword,semantic],index)=>({keyword,semantic,index})),w,m)
            console.log(JSON.stringify(out.sort((a,b)=>a.index-b.index).map(r=>r.score)))"""
            actual=json.loads(subprocess.check_output(['node','--input-type=module','-e',js,json.dumps([rows,weight,method])]))
            expected=fuse(rows,weight,method=='rrf')
            assert all(math.isclose(a,b) for a,b in zip(actual,expected,strict=True))
