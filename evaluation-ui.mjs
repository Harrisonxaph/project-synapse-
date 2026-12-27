import {docs,benchmark} from './evaluation.mjs'
import {player,$} from './player.mjs'
import {bytes} from './library.mjs'
const inspect=player($('player')),f=x=>+x.toFixed(5)
let split='development',results
for(const doc of docs){
  const item=document.createElement('li')
  item.textContent=doc
  $('docs').append(item)
}
function show(){
  const r=results[$('question').selectedIndex],k=+$('k').value
  const ids=a=>a.map(i=>i+1).join(', ')||'none'
  $('detail').textContent=['Relevant · '+ids(r.labels),'Returned · '+ids(r.order.slice(0,k)),
    'Binary hits · '+r.flags,'Discounted gains · '+r.gains.map(f),
    'DCG '+f(r.dcg)+' / ideal '+f(r.ideal)+' ≈ '+f(r.ndcg),
    'Retrieval '+f(r.ms)+' ms'].join('\n')
  const line=(code,value,note,type='float')=>({code,value,note,type})
  inspect([
    line('flags = ['+r.flags+']',r.flags,'One means relevant, zero means a miss. Empty slots contribute nothing.','list'),
    line('hits = sum(flags)',r.hits,'Add the ones to count useful results.','int'),
    line('precision = hits / '+k,r.precision,'Divide by the number of requested slots.'),
    line('recall = hits / '+r.labels.length,r.recall,'Divide instead by the total number of labelled relevant notes.'),
    line('first = flags.index(1) + 1 if 1 in flags else 0',r.first,'Convert the first matching index to a one-based rank. A miss returns zero.','int'),
    line('rr = 1 / first if first else 0.0',r.rr,'Avoid dividing by zero when nothing matched.'),
    line('ndcg = '+r.dcg+' / '+r.ideal,r.ndcg,'Use the actual and ideal discounted sums shown above.')
  ])
}
function run(){
  results=benchmark(split,+$('k').value,+$('method').value)
  $('split').textContent=split==='held'?'Held-out · parameters frozen':'Development · three questions'
  $('question').replaceChildren(...results.map(r=>new Option(r.q)))
  $('totals').textContent=['precision','recall','hit','rr','ndcg','ms'].map(key=>
    key+' · '+f(results.reduce((s,r)=>s+r[key],0)/results.length)).join('\n')+
    '\nCollection JSON · '+bytes(JSON.stringify(docs))+' bytes\nDense vector values · '+docs.length*5*8+' bytes'
  show()
}
$('hold').onclick=()=>{
  split='held'
  for(const id of ['hold','k','method'])$(id).disabled=true
  run()
}
$('k').onchange=$('method').onchange=run
$('question').onchange=show
run()
