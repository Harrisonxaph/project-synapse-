import {rerank} from './rerank.mjs'
import {player,$} from './player.mjs'
export function stage(rows,q){
  const enabled=$('rerank').checked
  const limit=+$('window').value
  const started=performance.now()
  const {pairs,omitted}=rerank(rows,q,limit,enabled)
  const elapsed=performance.now()-started
  $('cost').textContent=(enabled?pairs.length:0)+' pair checks · '+elapsed.toFixed(3)+' ms for window processing (timer may round to zero).'
  $('moves').textContent=pairs.map((p,i)=>'P'+(p.index+1)+' · '+p.original+' → '+(i+1)+' · '+(!enabled?'unchanged':p.phrase?'phrase found':'no phrase')).join('\n')||'No candidates'
  $('omitted').textContent='Outside window · '+(omitted.map(p=>'P'+(p.index+1)).join(', ')||'none')
  return pairs
}
export function setupStages(update){
  $('rerank').onchange=$('window').onchange=update
  const inspect=player($('pair-player'))
  inspect([
    {code:'words = ["red", "ball", "dog"]',value:['red','ball','dog'],note:'Use a fixed demonstration passage.'},
    {code:'query = ["ball", "dog"]',value:['ball','dog'],note:'Keep order and repetitions in the query.'},
    {code:'part = words[1:3]',value:['ball','dog'],note:'Take the two adjacent positions starting at index one.'},
    {code:'match = part == query',value:true,type:'bool',note:'Double equals compares both lists in order. The live rule checks possible starts until it finds a match.'}
  ])
}
