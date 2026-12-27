import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {experiment} from './capstone.mjs'
const data=JSON.parse(readFileSync(process.argv[2],'utf8'))
assert.equal(data.schema,'synapse-project-1')
const result=experiment(data.docs,data.labels,data.submission.config)
for(const key of ['baseline','revised']){
  for(const prop of ['revision','order','metrics','context']){
    assert.deepEqual(result[key][prop],data[key][prop])
  }
}
console.log('Model, source order, metrics and context reproduced. Learner claims require review.')
