import {research} from '../research.mjs'
import {benchmark} from '../evaluation.mjs'
const docs=Array.from({length:100},(_,i)=>({id:String(i),version:1,text:'moon dust lunar probe orbit rocket '.repeat(50)}))
const config={q:'moon probe',mode:'word',size:30,overlap:3,k:5,budget:100,weight:.5,prefer:true}
const times=[]
for(let i=0;i<10;i++){
  const start=performance.now()
  const result=research(docs,config)
  times.push(performance.now()-start)
  if(i===0) console.log('JSON bytes',Buffer.byteLength(JSON.stringify(docs)),'passages',result.passageCount)
}
console.log('milliseconds',times.map(x=>x.toFixed(2)))
console.log('max RSS KiB',process.resourceUsage().maxRSS)
for(const split of ['development','held']){
  const rows=benchmark(split,3,.5)
  console.log(split,['precision','recall','hit','rr','ndcg'].map(key=>rows.reduce((s,r)=>s+r[key],0)/rows.length))
}
