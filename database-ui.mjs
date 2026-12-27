import {transaction,artifact,bytes} from './library.mjs'
import {lookup,valid} from './indexing.mjs'
import {player,$} from './player.mjs'
player($('player'))([
  {code:'query = [1, 0]',value:[1,0],note:'Unit length along the first dimension.'},
  {code:'rows = [[0, 1], [1, 0]]',value:[[0,1],[1,0]],note:'Each inner list holds one stored vector.'},
  {code:'scores = []',value:[],note:'Begin with no comparisons.'},
  {code:'for row in rows:',value:[0,1],note:'Visit position zero.'},
  {code:'    scores.append(row[0]*query[0] + row[1]*query[1])',value:[0],note:'0 × 1 + 1 × 0 gives zero.'},
  {code:'for row in rows:',value:[1,0],note:'Visit position one.'},
  {code:'    scores.append(row[0]*query[0] + row[1]*query[1])',value:[0,1],note:'1 × 1 + 0 × 0 gives one.'},
  {code:'best = scores.index(max(scores))',value:1,type:'int',note:'Find the largest value, then its first position. Use this position to look up the source ID.'}
].map((frame,i)=>({...frame,line:[0,1,2,3,4,3,4,5][i]})),
['query = [1, 0]','rows = [[0, 1], [1, 0]]','scores = []','for row in rows:','    scores.append(row[0]*query[0] + row[1]*query[1])','best = scores.index(max(scores))'])
let docs=[],rows,worker,epoch=0
function render(){
  $('results').replaceChildren()
  $('reason').textContent=''
  $('build').disabled=!!worker||!docs.length
  $('cancel').disabled=!worker
  $('storage').textContent=docs.length+' sources · '+(rows?rows.length+' vectors\n'+rows.length*5*8+' bytes of float64 values · '+bytes(JSON.stringify(rows))+' bytes as JSON (storage overhead excluded)':'No compatible index')
  if(!rows)return
  const results=lookup($('query').value,docs,rows,$('format').value)
  $('reason').textContent=results.length+' nonzero comparisons. Format filters run first. Zero directions are skipped.'
  for(const {doc,row,value} of results){
    const li=document.createElement('li')
    li.textContent=doc.title+' · '+value.toFixed(5)+'\n'+row.id+' v'+row.version+'\n'+row.revision+'\n'+JSON.stringify(row.vector.map(x=>+x.toFixed(4)))
    $('results').append(li)
  }
}
function stop(message){
  worker?.terminate()
  worker=null
  $('notice').textContent=message
  render()
}
async function load(){
  const id=++epoch
  docs=[]
  rows=null
  stop('Reading the library…')
  try{
    const snapshot=await transaction()
    const stored=await artifact('vectors',snapshot)
    if(id!==epoch)return
    docs=snapshot
    rows=valid(docs,stored)?stored:null
    stop(rows?'Loaded saved index.':'Build after adding notes.')
  }catch(error){if(id===epoch)stop(error.message)}
}
$('build').onclick=()=>{
  const id=++epoch
  worker=new Worker('./index-worker.mjs',{type:'module'})
  worker.onerror=()=>stop('Indexing interrupted. Retry.')
  worker.onmessage=async e=>{
    if(id!==epoch)return
    $('cancel').disabled=true
    try{
      const result=await artifact('vectors',docs,e.data)
      if(id!==epoch)return
      rows=result
      stop('Index saved.')
    }catch(error){if(id===epoch){rows=null;stop(error.message)}}
  }
  worker.postMessage(docs)
  $('notice').textContent='Encoding locally…'
  render()
}
$('cancel').onclick=()=>{epoch++;stop('Cancelled before commit.')}
$('query').oninput=$('format').onchange=render
window.onpageshow=load
if(typeof BroadcastChannel==='function')new BroadcastChannel('synapse-library').onmessage=load
render()
