import {generate} from './rag.mjs'
import {$} from './player.mjs'
export function setupRag(){
  let context,active
  function reset(next){
    context=next
    active?.abort()
    active=null
    $('reply').textContent=''
    $('send').disabled=!context?.evidence.length||!$('model').value.trim()
    $('stop').disabled=true
    $('status').textContent=context?.evidence.length?'Evidence ready. No request sent.':'Insufficient evidence. Generation disabled.'
    $('sources').textContent=context?.evidence.map(e=>e.id+' · '+e.text+(e.truncated?' [cut]':'')).join('\n')??''
  }
  for(const id of ['model','port'])$(id).oninput=()=>reset(context)
  $('stop').onclick=()=>active?.abort()
  $('send').onclick=async()=>{
    if(active||!confirm('Send the displayed question and evidence to your own local service on 127.0.0.1?'))return
    const controller=new AbortController()
    active=controller
    const timeout=setTimeout(()=>controller.abort(),45000)
    $('stop').disabled=false
    $('send').disabled=true
    $('status').textContent='Waiting for local inference…'
    $('reply').textContent=''
    try{
      const result=await generate(context,$('model').value,$('port').valueAsNumber,controller.signal)
      if(active!==controller)return
      $('reply').textContent=result.answer+'\nClaimed citations · '+(result.cited.join(', ')||'none')
      $('status').textContent='Local endpoint response · unverified. '+(!result.cited.length?'No citations.':
        result.missing.length?'Unknown source IDs · '+result.missing.join(', '):'IDs exist. Check every claim manually.')
    }catch(e){
      if(active===controller)$('status').textContent=controller.signal.aborted?'Stopped or timed out. Evidence retained.':
        'No usable answer. Check service, permissions and JSON format. '+e.message
    }finally{
      clearTimeout(timeout)
      if(active===controller){active=null;$('stop').disabled=true;$('send').disabled=false}
    }
  }
  reset(null)
  return reset
}
