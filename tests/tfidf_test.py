import subprocess
import json
import math
from tfidf import reference,weight
for docs in [['moon moon rock','moon dust','red dust'],['a a','a','a'],['月 dog','','🎾 月']]:
    data=reference(docs)
    result=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
    import {matrix} from './tfidf.mjs'
    console.log(JSON.stringify(matrix(JSON.parse(process.argv[1]))))
    """,json.dumps(docs)]))
    assert result['terms']==data['terms']
    for i,doc in enumerate(docs):
        for j,t in enumerate(data['terms']):
            df=sum(t in d.split() for d in docs)
            expected=data['matrix'][i][j]
            assert math.isclose(weight(doc.split(),t,len(docs),df),expected)
            assert math.isclose(result['vectors'][i][j],expected)
