import {transaction} from './library.mjs'
import {player,$} from './player.mjs'
import {chunk} from './chunks.mjs'
const sample={id:'mission',version:1,title:'Mission log',text:'Mission log: testing ion engine. It travels slowly.\n\nSolar panels power the engine. Engineers check the probe.'}
const items=sample.text.split(' ').slice(0,6)
player($('player'))([
 {code:'items = '+JSON.stringify(items),value:items,note:'Keep six whitespace tokens in order.'},
 {code:'first = items[0]',value:items[0],note:'Square brackets with one index select one string.'},
 {code:'last = items[-1]',value:items.at(-1),note:'One step back from the end gives the last string. Both single indexes fail on an empty list.'},
 {code:'part = items[1:3]',value:items.slice(1,3),note:'Keep indexes 1 and 2. Stop before 3. A slice returns another list.'}
])
let docs=[sample],chunks=[],doc=sample
function show(){
  const i=$('chosen').selectedIndex,c=chunks[i]
  $('prevChunk').disabled=i<=0
  $('nextChunk').disabled=i<0||i+1>=chunks.length
  $('original').textContent=doc.text
  $('chunk').textContent=$('meta').textContent=$('boundary').textContent=''
  if(!c)return
  const chars=Array.from(doc.text)
  const mark=document.createElement('mark')
  mark.textContent=c.text
  $('original').replaceChildren(chars.slice(0,c.start).join(''),mark,chars.slice(c.end).join(''))
  $('chunk').textContent=c.text
  $('chunk').className=$('phrase').value&&c.text.includes($('phrase').value)?'hit':''
  $('meta').textContent='Source · '+doc.title+'\nID · '+c.id+'\nCharacters ['+c.start+', '+c.end+') · units ['+c.i+', '+c.stop+')'
  $('boundary').textContent='Next characters beyond the cut · '+(chars.slice(c.end,c.end+32).join('')||'End of source')
}
function update(){
  doc=docs[$('source').selectedIndex]??sample
  const phrase=$('phrase').value
  chunks=[]
  try{
    if(Array.from(doc.text).length>5000)throw Error('Choose a source up to 5,000 characters for this interactive lesson.')
    const result=chunk(doc,$('unit').value,$('size').valueAsNumber,$('overlap').valueAsNumber)
    chunks=result.chunks
    const total=chunks.reduce((n,c)=>n+c.stop-c.i,0)
    const hits=chunks.filter(c=>c.text.includes(phrase)).length
    $('stats').textContent=chunks.length+' chunks · '+result.units.length+' original units · '+total+' processed · '+(total-result.units.length)+' repeated. '+
      (!phrase?'Enter a phrase.':doc.text.includes(phrase)?hits?'Found in '+hits+' chunks.':'Source contains phrase but every chunk misses it.':'Phrase absent from source.')
  }catch(e){$('stats').textContent=e.message}
  $('chosen').replaceChildren(...chunks.map((c,i)=>new Option((i+1)+' · '+(phrase&&c.text.includes(phrase)?'Match':'—')+' · '+c.text.slice(0,35))))
  show()
}
for(const id of ['unit','size','overlap','source','phrase'])$(id).oninput=update
$('chosen').onchange=show
$('prevChunk').onclick=()=>{$('chosen').selectedIndex--;show()}
$('nextChunk').onclick=()=>{$('chosen').selectedIndex++;show()}
$('reset').onclick=()=>{
  $('unit').selectedIndex=$('source').selectedIndex=0
  for(const id of ['size','overlap','phrase'])$(id).value=$(id).defaultValue
  update()
}
async function refresh(){
  try{docs=[sample,...await transaction()]}catch{docs=[sample]}
  $('source').replaceChildren(...docs.map(d=>new Option(d.title+' · '+d.id.slice(0,8))))
  update()
}
window.onpageshow=refresh
if(typeof BroadcastChannel==='function')new BroadcastChannel('synapse-library').onmessage=refresh
