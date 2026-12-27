import {tokens} from './normal.mjs'
export function rerank(rows,query,limit,enabled){
  const terms=tokens(query.toLowerCase())
  const eligible=rows.filter(r=>r.score>0)
  const window=eligible.slice(0,limit)
  const pairs=window.map((r,i)=>{
    const words=tokens(r.text.toLowerCase())
    const phrase=enabled&&terms.length>0&&words.some((_,j)=>terms.every((t,k)=>words[j+k]===t))
    return {...r,original:i+1,phrase}
  })
  if(enabled)pairs.sort((a,b)=>Number(b.phrase)-Number(a.phrase)||a.original-b.original)
  return {pairs,omitted:eligible.slice(limit)}
}
