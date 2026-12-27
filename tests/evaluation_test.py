from evaluation import metrics
import subprocess,json,math
for order in [[],[2,1,0],[1,0],[2,3]]:
    for k in [1,3,5]:
        js="""import {metrics} from './evaluation.mjs'
        const m=metrics(...JSON.parse(process.argv[1]))
        console.log(JSON.stringify([m.precision,m.recall,m.hit,m.rr,m.ndcg]))"""
        args=[order,[0,1],k]
        actual=json.loads(subprocess.check_output(['node','--input-type=module','-e',js,json.dumps(args)]))
        assert all(math.isclose(a,b) for a,b in zip(actual,metrics(*args),strict=True))
assert metrics([9,0,8],[0,1],3)[:4]==[1/3,.5,1,.5]
