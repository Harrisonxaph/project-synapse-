import {chunk} from './chunks.mjs'
import {hybrid} from './hybrid.mjs'
import {rerank} from './rerank.mjs'
import {construct} from './context.mjs'
import {revision} from './embeddings.mjs'
export function research(docs,config){
  const {q,size,overlap,mode,weight,k,budget,prefer}=config
  if(!q.trim())throw Error('Enter a query.')
  const passages=[]
  for(const doc of docs){
    const {chunks}=chunk(doc,mode,size,overlap)
    for(const c of chunks){
      passages.push({...c,source:doc.id,title:doc.title,version:doc.version,location:doc.source,record:doc.record})
      if(passages.length>3000)throw Error('Over 3,000 passages. Increase size or narrow the collection.')
    }
  }
  const start=performance.now()
  const rows=hybrid(passages.map(c=>c.text),q,weight)
  const {pairs}=rerank(rows,q,k,prefer)
  const context=construct(q,pairs,budget,k)
  const results=pairs.map(r=>({...r,...passages[r.index],label:'P'+(r.index+1)}))
  return {config,revision,passageCount:passages.length,results,context,ms:performance.now()-start}
}
