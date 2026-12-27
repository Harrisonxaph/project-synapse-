import {setupRag} from './rag-ui.mjs'
const showRag=setupRag()
import {contextStage,setupContext} from './context-ui.mjs'
import {stage,setupStages} from './stages.mjs'
import {hybrid} from './hybrid.mjs'
import {embed} from './embeddings.mjs'
import {player,$} from './player.mjs'
const inspect=player($('player'))
const fmt=x=>x==null?'—':Number(x.toFixed(6))
function update(){
  const docs=$('docs').value.split('\n'),q=$('q').value
  const method=$('method').value,w=+$('alpha').value,t=+$('threshold').value
  $('alpha').disabled=method==='rrf'
  $('weight').textContent=method==='rrf'?'unused':w
  $('minimum').textContent=t
  const query=embed(q)
  $('trace').textContent='Lowercase · '+q.toLowerCase()+'\nTokens '+JSON.stringify(query.words)+'\nVector '+JSON.stringify(query.vector.map(fmt))+'\nUnknown '+JSON.stringify(query.unknown)
  const rows=hybrid(docs,q,w,method,t)
  const previous=$('pick').selectedIndex
  $('pick').replaceChildren(...docs.map((_,i)=>new Option('P'+(i+1))))
  $('pick').selectedIndex=previous>=0&&previous<docs.length?previous:0
  $('ranking').replaceChildren()
  rows.forEach((r,i)=>{
    const p=document.createElement('p')
    p.textContent='P'+(r.index+1)+' · '+r.text+'\n'+(r.keywordDetail?.rank??'—')+' / '+(r.semanticDetail?.rank??'—')+' → '+(r.score?i+1+' · '+fmt(r.score):'Excluded · no weighted vote')
    if(r.score)p.className='hit'
    $('ranking').append(p)
  })
  const row=rows.find(r=>r.index===$('pick').selectedIndex)
  const frames=[],details=[]
  for(const [name,key,raw] of [['keyword','keyword',row.keyword],['vector','semantic',row.cosine]]){
    const d=row[key+'Detail']
    details.push(name+' · raw '+fmt(raw)+' · max '+fmt(d?.max)+' · scaled '+fmt(d?.scaled)+' · vote '+fmt(d?.contribution))
    const code=!d?'0.0':method==='rrf'?'1 / (60 + '+d.rank+')':'('+raw+' / '+d.max+') * '+(key==='keyword'?w:1-w)
    frames.push({code:name+' = '+code,value:d?.contribution??0,type:'float',
      note:!d?'No eligible positive score. Skip division and give zero.':method==='rrf'?'Divide one by sixty plus this position. The offset softens the difference between the first ranks.':'Divide by the largest eligible score, then multiply by this method’s share.'})
  }
  frames.push({code:'combined = keyword + vector',value:row.score,type:'float',note:'Add the two contributions. This number orders candidates only. It is not a probability.'})
  $('details').textContent=details.join('\n')
  inspect(frames)
  const pairs=stage(rows,q)
  showRag(contextStage(q,pairs))
}
for(const id of ['docs','q','alpha','method','threshold','pick'])$(id).oninput=update
$('reset').onclick=()=>{
  $("budget").value=12;$("count").value=3;$("reverse").checked=false
  $("window").value="3";$("rerank").checked=true
  for(const id of ['docs','q','alpha','threshold'])$(id).value=$(id).defaultValue
  $('method').selectedIndex=$('pick').selectedIndex=0
  update()
}
setupStages(update)
setupContext(update)
update()
