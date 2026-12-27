import {lexical} from './bm25.mjs'
import {embed,semantic} from './embeddings.mjs'
export function fuse(rows,weight=.5,method='weighted'){
  if(!(weight>=0&&weight<=1))throw Error('Weight must be in [0,1]')
  const output=rows.map(r=>({...r,score:0}))
  for(const key of ['keyword','semantic']){
    const ranked=output.filter(r=>r[key]>0).sort((a,b)=>b[key]-a[key]||a.index-b.index)
    const max=ranked[0]?.[key]??0
    const factor=key==='keyword'?weight:1-weight
    ranked.forEach((r,i)=>{
      const rank=i+1
      const scaled=r[key]/max
      const contribution=method==='rrf'?1/(60+rank):scaled*factor
      r[key+'Detail']={rank,scaled,max,contribution}
      r.score+=contribution
    })
  }
  return output.sort((a,b)=>b.score-a.score||a.index-b.index)
}
export function hybrid(docs,q,weight=.5,method='weighted',threshold=.05){
  const rows=lexical(docs.map(t=>t.toLowerCase()),q.toLowerCase())
  const similarities=new Map(semantic(embed(q),docs.map(embed)).map(r=>[r.index,r.value]))
  return fuse(rows.map(({index,bm25})=>{
    const cosine=similarities.get(index)??null
    return {index,text:docs[index],keyword:bm25,cosine,semantic:cosine>threshold?cosine:0}
  }),weight,method)
}
