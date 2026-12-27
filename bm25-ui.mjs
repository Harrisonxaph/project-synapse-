import {lexical,order} from './bm25.mjs'
import {player,$} from './player.mjs'
const inspect=player($('player'))
const f=x=>Number(x.toFixed(5))
function options(id,labels){
  const old=$(id).selectedIndex
  $(id).replaceChildren(...labels.map(t=>new Option(t)))
  if(old>=0&&old<labels.length)$(id).selectedIndex=old
}
function update(){
  const docs=$('docs').value.split('\n'), k=+$('k').value,b=+$('b').value
  $('kv').value=k
  $('bv').value=b
  const rows=lexical(docs,$('query').value,k,b)
  options('doc',docs.map((_,i)=>'Report '+(i+1)))
  const row=rows[$('doc').selectedIndex]
  options('term',row.parts.map(p=>p.term))
  const part=row.parts[$('term').selectedIndex]
  $('lists').replaceChildren()
  for(const [key,name] of [['tf','Count'],['tfidf','TF-IDF'],['bm25','BM25']]){
    const title=document.createElement('h2')
    const list=document.createElement('ol')
    title.textContent=name
    const ranked=order(rows,key)
    if(!ranked.length)title.textContent+=' · No matches'
    for(const r of ranked){
      const li=document.createElement('li')
      li.textContent='Report '+(r.index+1)+' · '+f(r[key])
      if(r===row)li.className='hit'
      list.append(li)
    }
    $('lists').append(title,list)
  }
  if(!part||!row.avg){
    $('math').textContent='Add query words and nonempty text.'
    return inspect([{code:'# No calculation',value:[],note:'No usable inputs.'}])
  }
  const {avg,length,relative,penalty}=row
  const {tf,df,odds,idf,saturation,bm25}=part
  const n=rows.length
  $('math').textContent=[
    'N = '+n+' · DF = '+df+' · TF = '+tf,
    'Lengths '+rows.map(r=>r.length).join(' + ')+' = '+rows.reduce((s,r)=>s+r.length,0),
    'Mean = total / '+n+' = '+f(avg),
    'Relative length = '+length+' / '+f(avg)+' ≈ '+f(relative),
    'Numerator = '+tf+' × '+(k+1)+' ≈ '+f(tf*(k+1)),
    'Denominator = '+tf+' + '+f(penalty)+' ≈ '+f(tf+penalty),
    ...row.parts.map(p=>p.term+' → '+f(p.bm25)),'Total ≈ '+f(row.bm25)
  ].join('\n')
  inspect([
    {code:'import math',value:'math',type:'module',note:'Use the natural logarithm from the Python standard library.'},
    {code:'odds = ('+n+' - '+df+' + 0.5) / ('+df+' + 0.5)',value:odds,type:'float',note:'Compare reports without this term to those with it. Half a count on both sides smooths extremes.'},
    {code:'idf = math.log(1 + odds)',value:idf,type:'float',note:'This positive BM25 variant dampens the rarity ratio. Its IDF differs from the TF-IDF rule.'},
    {code:'relative = '+length+' / '+avg,value:relative,type:'float',note:'A ratio above one means a longer than average report.'},
    {code:'penalty = '+k+' * (1 - '+b+' + '+b+' * relative)',value:penalty,type:'float',note:'Blend a fixed 1 with relative length and multiply by k₁. A bigger denominator reduces the reward.'},
    {code:'tf = '+tf,value:tf,type:'int',note:'Count the selected word in this report.'},
    {code:'gain = tf * ('+k+' + 1) / (tf + penalty) if tf else 0',value:saturation,type:'float',note:'If the count is zero, use zero to avoid division by zero. Otherwise divide. As TF grows at fixed length, the gain approaches k₁ + 1.'},
    {code:'contribution = idf * gain',value:bm25,type:'float',note:'Multiply rarity by gain. Sum these contributions across distinct query terms.'}
  ])
}
for(const id of ['docs','query','k','b','doc','term'])$(id).oninput=update
$('reset').onclick=()=>{
  for(const id of ['docs','query','k','b'])$(id).value=$(id).defaultValue
  $('doc').selectedIndex=$('term').selectedIndex=0
  update()
}
update()
