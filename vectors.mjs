export function measure(a,b){
  if(!a.length||a.length!==b.length||![...a,...b].every(Number.isFinite))throw Error('Use matching nonempty numeric dimensions.')
  const sum=x=>x.reduce((s,v)=>s+v,0)
  const squares=x=>x.map(v=>v*v)
  const products=a.map((v,i)=>v*b[i])
  const dot=sum(products)
  const lengthA=Math.sqrt(sum(squares(a))),lengthB=Math.sqrt(sum(squares(b)))
  const deltas=squares(a.map((v,i)=>v-b[i]))
  const distance=Math.sqrt(sum(deltas))
  const cosine=lengthA&&lengthB?Math.min(1,Math.max(-1,dot/(lengthA*lengthB))):null
  return {products,dot,lengthA,lengthB,deltas,distance,cosine}
}
export function nearest(query,vectors,metric='cosine'){
  if(!['distance','cosine','dot'].includes(metric))throw Error('Unknown metric')
  return vectors.map((v,index)=>({index,value:measure(query,v)[metric]}))
    .filter(r=>r.value!==null).sort((x,y)=>(metric==='distance'?1:-1)*(x.value-y.value)||x.index-y.index)
}
