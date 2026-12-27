import {embed,revision,semantic} from './embeddings.mjs'
export function build(docs){
  return docs.map(d=>({id:d.id,version:d.version,revision,vector:embed(d.text).vector}))
}
export function valid(docs,rows){
  return Array.isArray(rows)&&docs.length===rows.length&&rows.every((r,i)=>
    r.id===docs[i].id&&r.version===docs[i].version&&r.revision===revision&&
    r.vector.length===5&&r.vector.every(Number.isFinite))
}
export function lookup(query,docs,rows,format='all'){
  if(!valid(docs,rows))throw Error('Index stale. Rebuild it.')
  const subset=docs.flatMap((doc,i)=>format==='all'||doc.format===format?[{doc,row:rows[i]}]:[])
  return semantic(embed(query),subset.map(r=>r.row)).map(({index,value})=>({...subset[index],value}))
}
