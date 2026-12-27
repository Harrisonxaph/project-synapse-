import {compare} from './normal.mjs'
import {player,$} from './player.mjs'
const inspect=player($('player'))
const ids=['q','docs','mode','trim','punct','spaces','word']
let saved, current
function update(){
  const config=Object.fromEntries(ids.map(id=>[id,$(id).type==='checkbox'?$(id).checked:$(id).value]))
  const options={...config,punctuation:config.punct?'.,!?-':''}
  const {rows,query,valid}=compare(config.docs.split('\n'),config.q,options)
  const source=$('source').selectedIndex
  $('source').replaceChildren(new Option('Query'),...rows.map((_,i)=>new Option('Note '+(i+1))))
  $('source').selectedIndex=source>0&&source<=rows.length?source:0
  inspect((rows[$('source').selectedIndex-1]??query).frames)
  $('summary').textContent=valid?'Processed query '+JSON.stringify(query.value)+' · tokens '+JSON.stringify(query.parts):
    'Use a nonblank query and exactly one token in word mode. Experiment paused.'
  $('results').replaceChildren()
  rows.forEach(r=>{
    const li=document.createElement('li')
    li.textContent=JSON.stringify(r.original)+' → '+JSON.stringify(r.value)+'\n'+(r.before?'Match':'Miss')+' → '+(!valid?'Paused':r.after?'Match':'Miss')
    if(r.after)li.className='hit'
    $('results').append(li)
  })
  const matches=rows.flatMap((r,i)=>r.after?[i+1]:[])
  current={config,matches}
  $('pin').disabled=!valid
  $('delta').textContent=''
  if(saved&&valid){
    const diff=ids.filter(id=>saved.config[id]!==config[id])
    const changes=(a,b)=>a.filter(i=>!b.includes(i)).join(', ')||'none'
    $('delta').textContent='Changed controls · '+(diff.join(', ')||'none')+'. Others held constant. '+
      (diff.includes('docs')?'Notes changed. Save a new baseline.':
      'Added notes '+changes(matches,saved.matches)+'. Lost notes '+changes(saved.matches,matches)+'.')
  }
}
$('pin').onclick=()=>{
  saved=current
  $('history').textContent+=JSON.stringify(saved)+'\n'
  update()
}
$('reset').onclick=()=>{
  for(const id of ids){
    const el=$(id)
    if(el.type==='checkbox')el.checked=false
    else el.value=id==='mode'?'lower':el.defaultValue
  }
  $('source').selectedIndex=0
  saved=null
  update()
}
for(const id of [...ids,'source'])$(id).oninput=update
update()
