import {transaction,artifact} from './library.mjs'
import {$} from './player.mjs'
let docs=[],report,worker,generation=0,ready=false
const fields=['q','mode','size','overlap','weight','k','budget','prefer']
const notes=['preparation','design','diagnosis','support','python','transfer']
for(const area of ['Python','Mathematics','AI engineering','Retrieval']){
  const label=document.createElement('label'),select=document.createElement('select')
  label.textContent=area+' · self-rating'
  select.id='level'+notes.length
  notes.push(select.id)
  select.append(new Option('Unrated'),...Array.from({length:8},(_,i)=>new Option(String(i))))
  label.append(select)
  $('rubric').append(label)
}
function snapshot(){
  const config={}
  for(const id of fields)config[id]=id==='prefer'?$(id).checked:['q','mode'].includes(id)?$(id).value:+$(id).value
  const selected=[],labels=[]
  for(const el of $('choose').querySelectorAll('select')){
    if(el.selectedIndex)selected.push(el.id)
    if(el.selectedIndex===2)labels.push(el.id)
  }
  return {config,selected,labels,notes:Object.fromEntries(notes.map(id=>[id,$(id).value]))}
}
function invalidate(){
  worker?.terminate()
  generation++
  worker=null
  report=null
  $('cancel').disabled=$('export').disabled=true
  $('before').textContent=$('after').textContent=$('notice').textContent=''
}
async function save(){
  if(!ready)return
  try{
    await artifact('draft',docs,snapshot())
    $('saved').textContent='Draft saved locally. Ratings are self-reported.'
  }catch(e){$('saved').textContent='Draft not saved. '+e.message}
}
$('project').oninput=e=>{
  if(!notes.includes(e.target.id))invalidate()
  save()
}
async function load(){
  ready=false
  invalidate()
  $('project').reset()
  $('choose').replaceChildren()
  $('saved').textContent=''
  const id=generation
  try{
    const snapshot=await transaction(),draft=await artifact('draft',snapshot)
    if(id!==generation)return
    docs=snapshot
    for(const d of docs){
      const label=document.createElement('label'),select=document.createElement('select')
      label.className='readout'
      label.textContent=d.title+' · '+d.id.slice(0,8)
      select.id=d.id
      select.append(new Option('Omit'),new Option('Distractor'),new Option('Relevant'))
      select.selectedIndex=draft?.labels.includes(d.id)?2:draft?.selected.includes(d.id)?1:0
      label.append(select)
      $('choose').append(label)
    }
    if(draft){
      for(const [key,value] of Object.entries({...draft.config,...draft.notes})){
        if(key==='prefer')$(key).checked=value
        else $(key).value=value
      }
    }
    ready=true
    $('notice').textContent=docs.length<2?'Add at least two notes in Library.':'Label sources, then run the comparison.'
  }catch(e){$('notice').textContent=e.message}
}
function describe(r){
  const m=r.metrics
  return ['Precision '+m.precision.toFixed(3)+' · Recall '+m.recall.toFixed(3),
    'RR '+m.rr.toFixed(3)+' · NDCG '+m.ndcg.toFixed(3),
    ...r.results.map(x=>x.label+' · '+x.title+' · '+x.id+'\n'+x.text),
    ...r.context.log,JSON.stringify(r.context.messages,null,2)].join('\n')
}
$('compare').onclick=()=>{
  invalidate()
  const state=snapshot()
  if(!ready||!state.labels.length||state.selected.length<=state.labels.length)
    return $('notice').textContent='Include at least one relevant note and one distractor.'
  for(const key of fields)if(!$(key).reportValidity())return
  const id=generation
  worker=new Worker('./capstone-worker.mjs',{type:'module'})
  worker.onmessage=({data})=>{
    if(id!==generation)return
    worker.terminate()
    $('cancel').disabled=true
    if(data.error)return $('notice').textContent=data.error
    report=data
    $('before').textContent=describe(data.baseline)
    $('after').textContent=describe(data.revised)
    $('notice').textContent='NDCG change · '+data.difference.toFixed(4)
    $('export').disabled=false
  }
  $('cancel').disabled=false
  worker.onerror=()=>{invalidate();$('notice').textContent='Worker failed. Retry.'}
  worker.postMessage({...state,docs:docs.filter(d=>state.selected.includes(d.id))})
}
$('cancel').onclick=invalidate
$('project').onsubmit=e=>{
  e.preventDefault()
  if(!report)return
  for(const id of notes)if(!$(id).value.trim())return $(id).focus()
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify({...report,submission:snapshot(),review:'Unverified learner submission'},null,2)],{type:'application/json'}))
  a.download='synapse-project.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
$('erase').onclick=async()=>{
  if(!confirm('Delete the current project draft?'))return
  await artifact('draft',docs,null)
  load()
}
window.onpageshow=load
if(typeof BroadcastChannel==='function')new BroadcastChannel('synapse-library').onmessage=load
