import {transaction,artifact} from './library.mjs'
import {setupRag} from './rag-ui.mjs'
import {$} from './player.mjs'
const rag=setupRag()
let docs=[],memory={groups:[],history:[]},worker,report,epoch=0
const controls=['q','mode','size','overlap','k','budget','weight','prefer']
function invalidate(){
  epoch++
  worker?.terminate()
  worker=null
  report=null
  $('results').replaceChildren()
  $('prompt').textContent=$('notice').textContent=''
  $('summary').value=''
  $('download').disabled=$('cancel').disabled=true
  rag(null)
}
function selected(){
  return [...$('choices').querySelectorAll('input:checked')].map(x=>x.value)
}
function apply(ids){
  invalidate()
  for(const input of $('choices').querySelectorAll('input'))input.checked=ids.includes(input.value)
}
function lists(){
  $('collection').replaceChildren(new Option('All sources'),...memory.groups.map(g=>new Option(g.name)),new Option('Custom selection'))
  $('collection').selectedIndex=memory.groups.length+1
  $('past').replaceChildren()
  for(const entry of memory.history){
    const button=document.createElement('button')
    button.textContent=entry.q+' · '+entry.mode+' · K '+entry.k
    button.onclick=()=>{
      apply(entry.ids)
      $('collection').selectedIndex=memory.groups.length+1
      for(const id of controls){
        if(id==='prefer')$(id).checked=entry[id]
        else $(id).value=entry[id]
      }
    }
    $('past').append(button)
  }
}
async function persist(data){
  const snapshot=docs
  try{
    await artifact('research',snapshot,data)
    if(snapshot!==docs)return
    memory=data
    lists()
  }catch(e){$('notice').textContent=e.message}
}
async function load(){
  invalidate()
  const token=epoch
  docs=[]
  $('choices').replaceChildren()
  memory={groups:[],history:[]}
  lists()
  try{
    const snapshot=await transaction()
    const stored=await artifact('research',snapshot)
    if(token!==epoch)return
    docs=snapshot
    if(stored)memory=stored
    for(const doc of docs){
      const label=document.createElement('label'),input=document.createElement('input')
      input.type='checkbox'
      input.checked=true
      input.value=doc.id
      label.className='toggle readout'
      label.append(input,doc.title+' · '+doc.id.slice(0,8))
      $('choices').append(label)
    }
    lists()
    $('collection').selectedIndex=0
    $('notice').textContent=docs.length+' library notes. '+(docs.length?'':'Add a source in Library.')
  }catch(e){$('notice').textContent=e.message}
}
$('choices').onchange=()=>{invalidate();$('collection').selectedIndex=memory.groups.length+1}
$('collection').onchange=()=>{
  const i=$('collection').selectedIndex
  apply(i===0?docs.map(d=>d.id):memory.groups[i-1]?.ids??selected())
}
$('save').onclick=()=>{
  const name=$('name').value.trim(),ids=selected()
  if(!name||!ids.length)return $('notice').textContent='Choose sources and a name.'
  persist({...memory,groups:[{name,ids},...memory.groups.filter(g=>g.name!==name)].slice(0,30)})
}
$('clear').onclick=()=>{invalidate();persist({groups:[],history:[]})}
for(const id of controls)$(id).oninput=invalidate
$('cancel').onclick=invalidate
$('run').onclick=()=>{
  invalidate()
  const config={ids:selected()}
  for(const id of controls){
    if(!$(id).reportValidity()||($(id).type==='number'&&!$(id).value))return $('notice').textContent='Check the numeric settings.'
    config[id]=id==='prefer'?$(id).checked:['q','mode'].includes(id)?$(id).value:+$(id).value
  }
  if(!config.ids.length)return $('notice').textContent='Choose at least one source.'
  const token=epoch
  worker=new Worker('./research-worker.mjs',{type:'module'})
  $('cancel').disabled=false
  $('notice').textContent='Searching…'
  worker.onerror=()=>{invalidate();$('notice').textContent='Worker unavailable.'}
  worker.onmessage=({data})=>{
    if(token!==epoch)return
    worker.terminate()
    worker=null
    $('cancel').disabled=true
    if(data.error)return $('notice').textContent=data.error
    report=data
    $('notice').textContent=data.passageCount+' passages · '+data.results.length+' retrieved · '+data.ms.toFixed(2)+' ms after chunking'
    for(const row of data.results){
      const detail=document.createElement('details'),title=document.createElement('summary'),body=document.createElement('pre')
      title.textContent=row.label+' · '+row.title+' · '+row.score.toFixed(4)
      const source=docs.find(d=>d.id===row.source)
      body.textContent=row.id+'\n'+row.location+' · record '+row.record+'\nBM25 '+row.keyword+' · cosine '+(row.cosine??'undefined')+'\n'+row.text+'\n\nOriginal\n'+source.text
      detail.append(title,body)
      $('results').append(detail)
    }
    $('prompt').textContent=JSON.stringify(data.context,null,2)
    $('download').disabled=false
    rag(data.context)
    persist({...memory,history:[config,...memory.history].slice(0,20)})
  }
  worker.postMessage({docs:docs.filter(d=>config.ids.includes(d.id)),config})
}
$('download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,report,summary:$('summary').value,unverifiedReply:$('reply').textContent},null,2)],{type:'application/json'}))
  a.download='synapse-research.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
window.onpageshow=load
if(typeof BroadcastChannel==='function')new BroadcastChannel('synapse-library').onmessage=load
