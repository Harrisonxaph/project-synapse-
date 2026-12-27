import {transaction,check,bytes,limit,ingest} from './library.mjs'
import {player,$} from './player.mjs'
const example='[{"title":"Probe","text":"Moon dust"}]'
player($('player'))([
  {code:'from pathlib import Path',value:'Path',type:'class',note:'Import the Path tool from a Python module for working with file locations. Without this name the next Path call fails.'},
  {code:'import json',value:'json',type:'module',note:'Bring in the standard library reader for structured text.'},
  {code:'path = Path("notes.json")',value:'notes.json',type:'Path',note:'Parentheses supply a filename to create a path relative to your working folder. Nothing has been read yet.'},
  {code:'raw = path.read_text(encoding="utf-8")',value:example,type:'str',note:'The dot accesses a method. The named argument tells it how to turn bytes into characters. A missing file raises FileNotFoundError.'},
  {code:'notes = json.loads(raw)',value:JSON.parse(example),type:'list',note:'Convert JSON text to a list of dictionaries. Skip this for ordinary TXT. Invalid syntax raises an error.'},
  {code:'title = notes[0]["title"]',value:'Probe',note:'First select the record at index zero, then its title key. Without loads, index zero would just select the opening bracket character.'}
])
let notes=[]
const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('synapse-library'):null
function display(){
  const n=notes.find(x=>x.id===$('select').value)
  $('metadata').textContent=n?[n.title,n.id,'Version '+n.version,n.source+' · '+n.format+' record '+n.record,n.created].join('\n'):'No matching source'
  $('body').textContent=n?.text??''
  $('remove').disabled=!n
}
function render(){
  const q=$('find').value
  const matches=notes.filter(n=>n.text.includes(q)||n.title.includes(q))
  $('usage').textContent=matches.length+' of '+notes.length+' notes · '+bytes(JSON.stringify(notes))+' / 1,500,000 JSON bytes · 100 notes maximum'
  $('select').replaceChildren(...matches.map(n=>new Option(n.title+' · '+n.id.slice(0,8),n.id)))
  display()
}
async function update(change){
  try{
    notes=await transaction(change)
    if(change){
      channel?.postMessage('changed')
      $('notice').textContent='Library updated locally.'
      $('find').value=''
    }
    render()
    return true
  }catch(e){$('notice').textContent='Could not update library. '+e.message;return false}
}
$('select').onchange=display
$('find').oninput=render
$('add').onclick=async()=>{
  const title=$('title').value,text=$('text').value
  if(await update(old=>old.concat(ingest(title,text,true)))){
    $('title').value=$('text').value=''
  }
}
for(const id of ['file','restore'])$(id).onchange=async e=>{
  const file=e.target.files[0]
  e.target.value=''
  if(!file)return
  try{
    if(file.size>(id==='file'?limit:1600000))throw Error('File too large')
    const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer())
    if(id==='file'){
      const rows=ingest(file.name,text)
      await update(old=>old.concat(rows))
    }else{
      const data=JSON.parse(text)
      if(data.schema!=='synapse-library-1')throw Error('Choose a Synapse library backup')
      const rows=check(data.notes)
      if(confirm('Replace the whole library?'))await update(()=>rows)
    }
  }catch(e){$('notice').textContent='Import failed. '+e.message}
}
$('remove').onclick=()=>{
  const id=$('select').value
  if(confirm('Delete this note?'))update(old=>old.filter(n=>n.id!==id))
}
$('erase').onclick=()=>{if(confirm('Delete every library note?'))update(()=>[])}
$('backup').onclick=async()=>{
  if(!await update())return
  const a=document.createElement('a')
  a.download='library.json'
  a.href=URL.createObjectURL(new Blob([JSON.stringify({schema:'synapse-library-1',notes})],{type:'application/json'}))
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
if(channel)channel.onmessage=()=>update()
window.onpageshow=()=>update()
