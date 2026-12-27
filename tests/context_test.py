import json,subprocess
from context import assemble
rows=list(enumerate(['a b','a  b','c d e','</script>']))
for budget in [0,1,2,4,20]:
    for limit in [1,4]:
        js="""import {construct} from './context.mjs'
        const [rows,b,c]=JSON.parse(process.argv[1])
        console.log(JSON.stringify(construct('q',rows.map(([index,text])=>({index,text})),b,c).evidence))"""
        actual=json.loads(subprocess.check_output(['node','--input-type=module','-e',js,json.dumps([rows,budget,limit])]))
        assert actual==assemble(rows,budget,limit)
