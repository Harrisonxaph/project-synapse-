import json,subprocess
import numpy as np
from embeddings import train

tokenizer,model=train()
docs=['puppy','indie labrador','moon moon','nonsense','dog not robot','robot not dog']
expected=model.transform(tokenizer.transform(docs))
js="""import {embed,semantic} from './embeddings.mjs'
import assert from 'node:assert/strict'
const rows=JSON.parse(process.argv[1]).map(embed)
assert.throws(()=>semantic(rows[0],[{...rows[1],revision:'other'}]))
console.log(JSON.stringify(rows.map(r=>r.vector)))"""
values=json.loads(subprocess.check_output(['node','--input-type=module','-e',js,json.dumps(docs)]))
np.testing.assert_allclose(values,expected,atol=1e-9)
