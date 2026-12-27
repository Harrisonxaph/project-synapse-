import {player,$} from './player.mjs'
import {rank,lesson} from './ranking.mjs'
const inspect=player($('player'))
function update(){
  const docs=$('notes').value.split('\n')
  const pick=$('pick').selectedIndex
  $('pick').replaceChildren(...docs.map((_,i)=>new Option('Note '+(i+1))))
  $('pick').selectedIndex=pick>=0&&pick<docs.length?pick:0
  $('ranked').replaceChildren()
  $('args').textContent=''
  let rows
  try{rows=rank(docs,$('term').value)}
  catch(error){
    $('status').textContent=error.message
    inspect([{code:'# Enter one keyword',value:'',note:'No calculation.'}])
    return
  }
  const chosen=rows.find(r=>r.index===$('pick').selectedIndex)
  $('args').textContent='words = '+JSON.stringify(chosen.words)+'\nterm = '+JSON.stringify(chosen.term)
  const {frames,lines}=lesson(chosen)
  inspect(frames,lines)
  $('status').textContent=rows.filter(r=>r.score).length+' matches · ties keep source order'
  rows.forEach((r,i)=>{
    const item=document.createElement('p')
    item.textContent=(r.score?'Rank '+(i+1):'Excluded')+' · Note '+(r.index+1)+' · '+r.score+' hits\n'+(r.text||'(empty)')
    const bar=document.createElement('progress')
    bar.max=rows[0].score||1
    bar.value=r.score
    bar.setAttribute('aria-label','Note '+(r.index+1)+' relative count')
    $('ranked').append(item,bar)
  })
}
for(const id of ['term','notes','pick'])$(id).oninput=update
$('baseline').onclick=()=>{
  for(const id of ['term','notes'])$(id).value=$(id).defaultValue
  $('pick').selectedIndex=0
  update()
}
update()
