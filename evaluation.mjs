import {hybrid} from './hybrid.mjs'
export const docs=['indie labrador fetch','dog tennis ball','football team goal','rocket moon launch','lunar probe orbit','python code list','robot sensor arm','coach team match']
export const splits={
  development:[['dog',[0,1]],['moon',[3,4]],['python',[5]]],
  held:[['soccer',[2,7]],['robotics',[6]],['spacecraft',[3,4]]]
}
export function metrics(order,labels,k){
  const relevant=new Set(labels)
  if(!relevant.size||new Set(order).size!==order.length||!Number.isInteger(k)||k<1)throw Error('Use positive K, unique candidates and at least one relevant label.')
  const flags=order.slice(0,k).map(id=>Number(relevant.has(id)))
  const hits=flags.reduce((a,b)=>a+b,0)
  const first=flags.indexOf(1)+1
  const discount=i=>1/Math.log2(i+2)
  const gains=flags.map((v,i)=>v*discount(i))
  const ideal=Array.from({length:Math.min(k,relevant.size)},(_,i)=>discount(i)).reduce((a,b)=>a+b,0)
  const dcg=gains.reduce((a,b)=>a+b,0)
  return {flags,hits,first,gains,ideal,dcg,precision:hits/k,recall:hits/relevant.size,
    hit:Number(hits>0),rr:first?1/first:0,ndcg:dcg/ideal}
}
export function benchmark(split,k,weight){
  return splits[split].map(([q,labels])=>{
    const start=performance.now()
    const order=hybrid(docs,q,weight).filter(r=>r.score>0).map(r=>r.index)
    const ms=performance.now()-start
    return {q,labels,order,ms,...metrics(order,labels,k)}
  })
}
