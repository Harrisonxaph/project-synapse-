import json
import subprocess
import tempfile
from pathlib import Path
from files import read_title

with tempfile.TemporaryDirectory() as tmp:
    path=Path(tmp)/'notes.json'
    path.write_text(json.dumps([dict(title='Probe',text='Moon dust')]))
    assert read_title(path)=='Probe'

subprocess.run(['node','--input-type=module','-e',r"""
import assert from 'node:assert/strict'
import {ingest,check} from './library.mjs'
const csv=ingest('a.csv','title,text\r\n"Moon","say ""hi"",\nworld"')
assert.equal(csv[0].text,'say "hi",\nworld')
assert.deepEqual(check(csv),csv)
assert.throws(()=>check([...csv,...csv]))
for(const args of [['x.csv','title,text\nx,"bad'],['x.json','{}'],['x.pdf','123'],
 ['x.txt',' '],['x.txt','x'.repeat(100001)],['x.json','[{"title":""}]']]){
  assert.throws(()=>ingest(...args))
}
"""],check=True)
