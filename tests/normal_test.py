import itertools
import json
import subprocess
from normalise import clean

cases = []
for s, mode, trim, p, spaces in itertools.product(
        ['  Straße! ', 'ΣΟΣ', 'é', 'A-B', '  ', 'a\x1cb', 'İ', 'ß.👋'],
        ['keep', 'lower', 'casefold'], [True,False], ['', '.,!?-'], [True,False]):
    cases.append([s,dict(mode=mode,trim=trim,punctuation=p,spaces=spaces),
                  clean(s, mode, trim, p, spaces)])
subprocess.run(['node','--input-type=module','-e',"""
import {normal} from './normal.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
for(const [s,opts,want] of JSON.parse(fs.readFileSync(0)))assert.equal(normal(s,opts).value,want)
"""],input=json.dumps(cases).encode(),check=True)
print(len(cases),'normalisation comparisons passed')
