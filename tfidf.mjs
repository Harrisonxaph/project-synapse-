import {tokens} from './normal.mjs'
export function matrix(docs){
  const words=docs.map(tokens)
  const terms=[...new Set(words.flat())].sort((a,b)=>{
    const x=Array.from(a),y=Array.from(b)
    for(let i=0;i<Math.min(x.length,y.length);i++){
      const diff=x[i].codePointAt(0)-y[i].codePointAt(0)
      if(diff)return diff
    }
    return x.length-y.length
  })
  const counts=words.map(row=>terms.map(t=>row.filter(word=>word===t).length))
  const features=terms.map((term,j)=>{
    const df=counts.filter(row=>row[j]>0).length
    const ratio=(1+docs.length)/(1+df)
    const log=Math.log(ratio)
    return {term,df,ratio,log,idf:log+1}
  })
  return {words,terms,counts,features,vectors:counts.map(row=>row.map((tf,j)=>tf*features[j].idf))}
}
