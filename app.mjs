import {trace,sample} from './engine.mjs'
const $ = id => document.getElementById(id)
const key = 'synapse.v1'
const initial = () => ({version:1,docs:sample.slice(0,3),query:'Indie',pos:0,attempts:[],exercise:0,draft:'',level:0})
let state = initial(), steps=[], timer
const tasks = [
  ['How many lines print for the original three notes and Indie? Enter a number.',
   'Count the notes containing Indie.', 'The Moon note fails. Both other notes pass.', '2'],
  ['The program searches for indie but the notes say Indie. Write the corrected assignment.',
   'Check the first character.', 'Assign a quoted string to query.', 'query = "Indie"'],
  ['Given documents, write a loop that prints notes containing Moon. Try it in local Python with the original list. Explain why only one note prints.',
   'Name your search text first.', 'Inside for, test membership before printing.', 'query = "Moon"\nfor document in documents:\n    if query in document:\n        print(document)'],
  ['Given jobs = ["Robot engineer", "Coach", "Python engineer"], write a search for engineer. Predict the output and explain what changes for Engineer.',
   'Use jobs as the list.', 'Change the item name consistently.', 'for job in jobs:\n    if "engineer" in job:\n        print(job)\n# First and third. Uppercase E gives no match.']
]
function validate(s){
  const string=(x,n)=>typeof x==='string' && x.length<=n
  if(s?.version!==1 || !Array.isArray(s.docs) || ![3,10].includes(s.docs.length)
    || !s.docs.every(x=>string(x,300)) || !string(s.query,100)
    || !Number.isInteger(s.pos) || s.pos<0 || s.pos>33
    || ![0,1,2,3].includes(s.exercise) || ![0,1,2,3].includes(s.level)
    || !string(s.draft,4000) || !Array.isArray(s.attempts)
    || !s.attempts.every(x=>string(x,5000))) throw Error('Invalid session')
  if([s.query,...s.docs].some(x=>/[\r\n]/.test(x)))throw Error('Single-line fields only')
  return Object.fromEntries(Object.keys(initial()).map(k=>[k,s[k]]))
}
try{state=validate(JSON.parse(localStorage.getItem(key))??initial())}
catch{$('error').textContent='Session unavailable. Starting with the sample.'}
function save(){
  const data=JSON.stringify(state)
  try{
    localStorage.setItem(key,data)
    $('storage').textContent=new Blob([data]).size+' bytes of session JSON saved locally.'
  }catch{$('storage').textContent='Storage unavailable or full. Export to keep your work.'}
}
function add(parent,tag,text,cls=''){
  const node=document.createElement(tag)
  node.textContent=text
  node.className=cls
  parent.append(node)
  return node
}
function pause(){
  clearInterval(timer)
  timer=null
  $('play').textContent='Play'
}
function render(){
  const {docs,query,pos}=state
  const s=steps[pos], previous=steps[pos-1]
  const end=pos===steps.length-1
  if(end||!s) pause()
  $('step').textContent=s?'Step '+pos+' / '+(steps.length-1):'Paused'
  $('note').textContent=s?.note??'Type a query to start. An empty search would match everything in Python.'
  $('current').textContent=s && s.index>=0 && s.index<docs.length
    ? 'Item '+(s.index+1)+' · index '+s.index+' · '+docs[s.index]+(s.condition===null?'':s.condition?' · True':' · False')
    : 'Index positions start at 0. The second item has index 1.'
  $('back').disabled=!pos
  for(const id of ['play','next']) $(id).disabled=!s||end
  $('run').disabled=!s
  for(const id of ['code','scan','variables','history','out']) $(id).replaceChildren()
  const lines=['documents = '+JSON.stringify(docs),'query = '+JSON.stringify(query),
    'for document in documents:', '    if query in document:', '        print(document)']
  lines.forEach((line,i)=>{
    const row=add($('code'),'div','','line'+(s?.line===i+1?' active':''))
    add(row,'small',String(i+1))
    add(row,'span',line)
  })
  const checked=steps.slice(0,pos+1).filter(x=>x.line===4)
  $('count').textContent=checked.length+' / '+docs.length+' tested'
  $('meter').max=docs.length
  $('meter').value=checked.length
  docs.forEach((doc,i)=>{
    const active=s?.index===i
    const match=checked[i]?.condition
    const row=add($('scan'),'div','','row'+(active?' active':''))
    const content=add(row,'span',(active?'▶ ':'')+'['+i+'] ')
    if(match){
      doc.split(query).forEach((part,j)=>{
        if(j) add(content,'mark',query)
        content.append(part)
      })
    }else content.append(doc||'(empty)')
    add(row,'small',match===undefined?(active?'Reading':'Waiting'):match?'True ✓':'False · skip',match?'hit':'')
  })
  for(const [name,value] of Object.entries(s?.variables??{})){
    add($('variables'),'div',name+' · '+(Array.isArray(value)?'list':'str')+' = '+JSON.stringify(value))
    add($('variables'),'small','Before '+(JSON.stringify(previous?.variables[name])??'unset'))
  }
  if(!pos) $('variables').textContent='No names assigned yet.'
  steps.slice(1,pos+1).forEach(x=>add($('history'),'li',x.note))
  $('out').textContent=s?.output.length?s.output.join('\n'):end?'No matches. Try a shorter piece of text.':'Nothing printed yet.'
  save()
}
function rebuild(pos=0){
  pause()
  steps=state.query?trace(state.docs,state.query):[]
  state.pos=Math.max(0,Math.min(pos,steps.length-1))
  render()
}
function setup(){
  $("evidence").value=""
  $('query').value=state.query
  $('edit').replaceChildren()
  state.docs.forEach((doc,i)=>{
    const field=add(add($('edit'),'label','Note '+(i+1)),'input','')
    field.maxLength=300
    field.value=doc
    field.oninput=()=>{state.docs[i]=field.value;rebuild()}
  })
  $('expand').hidden=state.docs.length===10
  $('exercise').selectedIndex=state.exercise
  $('answer').value=state.draft
  exercise()
  rebuild(state.pos)
}
$('query').oninput=e=>{state.query=e.target.value;rebuild()}
$('expand').onclick=()=>{state.docs.push(...sample.slice(3));state.pos=0;setup()}
$('reset').onclick=()=>{Object.assign(state,{docs:sample.slice(0,3),query:'Indie',pos:0});setup()}
$('restart').onclick=()=>rebuild()
$('run').onclick=()=>rebuild(steps.length-1)
$('back').onclick=()=>{pause();state.pos--;render()}
$('next').onclick=()=>{pause();state.pos++;render()}
function play(){
  if(timer) return pause()
  $('play').textContent='Pause'
  timer=setInterval(()=>{state.pos++;render()},Number($('speed').value))
}
$('play').onclick=play
$('speed').onchange=()=>{if(timer){pause();play()}}
function exercise(){
  const task=tasks[state.exercise]
  $('task').textContent=task[0]
  $('help').textContent=state.level?task[state.level]:''
  $('hint').disabled=state.level>=2
  $('feedback').textContent=''
  $('attempts').replaceChildren()
  $('counts').replaceChildren()
  for(const option of $('area').options){
    const count=state.attempts.filter(x=>x.split('\n')[0].includes(' · Self-report · '+option.value+' · ')).length
    add($('counts'),'p',option.value+' · '+count+' journal entries')
  }
  state.attempts.forEach(x=>add($('attempts'),'li',x))
}
function fresh(){
  state.exercise=$('exercise').selectedIndex
  $('answer').value=state.draft=''
  state.level=0
  exercise()
  save()
}
$('fresh').onclick=$('exercise').onchange=fresh
$('answer').maxLength=4000
$('answer').oninput=e=>{state.draft=e.target.value;save()}
$('hint').onclick=()=>{state.level++;exercise();save()}
$('solution').onclick=()=>{state.level=3;exercise();save()}
$('check').onclick=()=>{
  const a=state.draft.trim(), n=state.exercise
  if(!a) return $('feedback').textContent='Try writing one step first.'
  const result=n===0?(a==='2'?'Correct. The first and third print.':'Check each note once. Count matching notes, not words.'):
    n===1?(/^query\s*=\s*(["'])Indie\1$/.test(a)?'Expected assignment recognised.':'Compare the name, quotes and capital I with line 2. Other valid forms need manual review.'):
    'Saved for human review. Run it locally and compare with the solution. No code executed here.'
  state.attempts.push(new Date().toISOString()+' · '+$('exercise').value+' · '+['Unaided attempt','Hint 1','Hint 2','Solution seen'][state.level]+'\n'+a+'\n'+result)
  exercise()
  $('feedback').textContent=result
  save()
}
$('export').onclick=()=>{
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}))
  link.download='synapse.json'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
$('import').onchange=async e=>{
  const file=e.target.files[0]
  if(!file)return
  try{
    if(file.size>5000000)throw Error()
    const data=validate(JSON.parse(await file.text()))
    if(confirm('Replace your current session?')){state=data;setup();$('error').textContent=''}
  }catch{$('error').textContent='Use a valid version 1 export under 5 MB.'}
  e.target.value=''
}
$('clear').onclick=()=>{if(confirm('Erase all attempts and experiments?')){state=initial();setup()}}
setup()
$('runtime').textContent='Offline cache unavailable'
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready)
    .then(()=>$('runtime').textContent='● Offline cache ready').catch(()=>{})
}

$('journal').onsubmit=e=>{
  e.preventDefault()
  const note=$('evidence').value.trim()
  if(!note)return
  state.attempts.push(new Date().toISOString()+' · Self-report · '+$('area').value+' · '+$('kind').value+'\n'+note)
  $('evidence').value=''
  exercise()
  save()
}
