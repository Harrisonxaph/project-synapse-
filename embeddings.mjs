import model from './model.mjs'
import {tokens} from './normal.mjs'
import {nearest} from './vectors.mjs'
export const revision=model.id
const lookup=new Map(model.terms.map((t,i)=>[t,model.weights[i]]))
export function embed(text){
  const words=tokens(text.toLowerCase())
  const vector=Array(5).fill(0),unknown=[]
  for(const word of words){
    const row=lookup.get(word)
    if(row)row.forEach((x,j)=>vector[j]+=x)
    else unknown.push(word)
  }
  return {revision,vector,words,unknown}
}
export function semantic(query,records){
  if(records.some(r=>r.revision!==query.revision)||query.revision!==revision)
    throw Error('Model mismatch. Rebuild the index.')
  return nearest(query.vector,records.map(r=>r.vector))
}
