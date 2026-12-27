import model from './model.mjs'
import {embed,semantic} from './embeddings.mjs'
import {lexical,order} from './bm25.mjs'
import {player,$} from './player.mjs'
const inspect=player($('player'))
$('runtime').textContent='JavaScript inference · fitted in Python with scikit-learn '+model.version+' · '+model.id
$('training').textContent=model.training.join('\n')
function update(){
  const docs=$('docs').value.split('\n'),q=$('query').value
  const query=embed(q),records=docs.map(embed)
  const keywords=order(lexical(docs.map(d=>d.toLowerCase()),q.toLowerCase()),'tf')
  $('keyword').textContent=keywords.map(r=>'Note '+(r.index+1)+' × '+r.tf).join(' · ')||'No literal hit'
  const ranked=semantic(query,records)
  $('results').replaceChildren()
  for(const {index,value} of ranked){
    const li=document.createElement('li')
    li.textContent='Note '+(index+1)+' · '+value.toFixed(5)
    $('results').append(li)
  }
  if(!ranked.length)$('results').textContent='No comparison. Query or all notes have zero length vectors.'
  const i=Math.max(0,$('source').selectedIndex)
  $('source').replaceChildren(new Option('Query'),...docs.map((_,j)=>new Option('Note '+(j+1))))
  $('source').selectedIndex=i<=docs.length?i:0
  const input=[$('query').value,...docs][$('source').selectedIndex]
  const {words,unknown,vector}=embed(input)
  $('info').textContent='Tokens '+JSON.stringify(words)+'\nIgnored '+JSON.stringify(unknown)+'\n5 dimensions · '+JSON.stringify(vector.map(x=>+x.toFixed(5)))
  const frames=[
    {code:'text = '+JSON.stringify(input),value:input,note:'Start with the chosen input.'},
    {code:'words = text.lower().split()',value:words,note:'Run lower first, then split its returned string.'},
    {code:'vector = [0.0] * 5',value:Array(5).fill(0),note:'Here multiplication repeats the one-element list five times.'}
  ]
  const total=Array(5).fill(0)
  for(const word of words){
    const weights=model.weights[model.terms.indexOf(word)]
    if(weights)weights.forEach((x,j)=>total[j]+=x)
    frames.push({code:'row = weights.get('+JSON.stringify(word)+', [0.0] * 5)',value:weights??Array(5).fill(0),
      note:'Look up a learned row in the model dictionary. Unknown words get zeros.'},
      {code:'vector = [a + b for a, b in zip(vector, row)]',value:[...total],
        note:'zip pairs matching positions. This compact loop adds each pair to build the next list. This sum is the pooling rule here.'})
  }
  inspect(frames)
}
for(const id of ['docs','query','source'])$(id).oninput=update
$('reset').onclick=()=>{
  for(const id of ['docs','query'])$(id).value=$(id).defaultValue
  $('source').selectedIndex=0
  update()
}
update()
