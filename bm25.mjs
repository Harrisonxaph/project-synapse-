import {tokens} from './normal.mjs'
export function lexical(documents,query,k=1.2,b=.75){
  if(!(k>=0&&k<=10&&b>=0&&b<=1))throw Error('Invalid BM25 parameters')
  const terms=[...new Set(tokens(query))]
  const n=documents.length
  const counts=documents.map(text=>{
    const words=tokens(text),freq=new Map()
    for(const w of words)freq.set(w,(freq.get(w)??0)+1)
    return {length:words.length,freq}
  })
  const avg=counts.reduce((total,r)=>total+r.length,0)/(n||1)
  const features=terms.map(term=>{
    const df=counts.filter(r=>r.freq.has(term)).length
    const odds=(n-df+.5)/(df+.5)
    return {term,df,odds,idf:Math.log(1+odds),tfidfWeight:1+Math.log((1+n)/(1+df))}
  })
  return counts.map(({length,freq},index)=>{
    const relative=avg?length/avg:0
    const penalty=k*(1-b+b*relative)
    const parts=features.map(f=>{
      const tf=freq.get(f.term)??0
      const saturation=tf?tf*(k+1)/(tf+penalty):0
      return {...f,tf,saturation,bm25:f.idf*saturation,tfidf:f.tfidfWeight*tf}
    })
    const sum=key=>parts.reduce((s,p)=>s+p[key],0)
    return {index,length,avg,relative,penalty,parts,tf:sum('tf'),tfidf:sum('tfidf'),bm25:sum('bm25')}
  })
}
export function order(rows,key){
  return [...rows].filter(r=>r[key]>0).sort((x,y)=>y[key]-x[key]||x.index-y.index)
}
