import recorded from './recorded.mjs'
import {matrix} from './tfidf.mjs'
import {player,$} from './player.mjs'
const inspect=player($('player'))
const fmt=x=>Number(x.toFixed(5))
function update(){
  const docs=recorded.docs.map((_,i)=>$('d'+i).value)
  const {terms,features,counts,vectors,words}=matrix(docs)
  const term=$('term').value||'moon'
  $('term').replaceChildren(...terms.map(t=>new Option(t)))
  if(terms.includes(term))$('term').value=term
  const i=$('row').selectedIndex,j=$('term').selectedIndex
  $('matrix').replaceChildren('Positions · '+JSON.stringify(terms))
  vectors.forEach((row,n)=>{
    const p=document.createElement('p')
    p.textContent='Note '+(n+1)+' · '+JSON.stringify(row.map(fmt))
    const bar=document.createElement('progress')
    bar.setAttribute('aria-label','Selected term weight, note '+(n+1))
    bar.max=Math.max(1,...vectors.flat())
    bar.value=row[j]??0
    $('matrix').append(p,bar)
  })
  $('comparison').textContent='Recorded scikit-learn '+recorded.version+'\n'+JSON.stringify(recorded.terms)+'\n'+recorded.matrix.map(row=>JSON.stringify(row.map(fmt))).join('\n')+'\n'+
    (docs.every((d,i)=>d===recorded.docs[i])?'Largest absolute error · '+Math.max(...vectors.flat().map((v,i)=>Math.abs(v-recorded.matrix.flat()[i]))):'Reset to compare identical inputs.')
  if(j<0){
    $('calc').textContent='No vocabulary. Add a word.'
    return inspect([{code:'# Empty vocabulary',value:[],note:'No cells to calculate.'}])
  }
  const {term:t,df,ratio,log,idf}=features[j],tf=counts[i][j],score=vectors[i][j]
  $('calc').textContent=['Bars show '+t+' relative to the largest cell.',
    'Counts · '+counts.map(r=>r[j]).join(', '),'DF = '+df+' of 3 ('+fmt(df/3*100)+'%)',
    '(1 + 3) / (1 + '+df+') = '+fmt(ratio),'ln(ratio) = '+fmt(log),
    'IDF = 1 + ln(ratio) = '+fmt(idf),'TF × IDF = '+tf+' × '+fmt(idf)+' ≈ '+fmt(score),
    'Display rounded to five decimals.'].join('\n')
  inspect([
    {code:'import math',value:'math',type:'module',note:'Load the standard mathematics functions for log.'},
    {code:'words = '+JSON.stringify(words[i]),value:words[i],note:'Use the selected note after splitting.'},
    {code:'tf = words.count('+JSON.stringify(t)+')',value:tf,type:'int',note:'Count equal items in this list, including repeats.'},
    {code:'df = '+df,value:df,type:'int',note:'Use the tally of nonzero document counts above. Count each note only once.'},
    {code:'ratio = (1 + 3) / (1 + df)',value:ratio,type:'float',note:'Parentheses make each addition happen before division. Slash gives a number with a fractional part.'},
    {code:'idf = math.log(ratio) + 1',value:idf,type:'float',note:'Call the natural log function and add a baseline of one.'},
    {code:'weight = tf * idf',value:score,type:'float',note:'The star means multiply. No occurrences gives zero, even for rare words.'}
  ])
}
$('reset').onclick=()=>{
  recorded.docs.forEach((d,i)=>$('d'+i).value=d)
  $('row').selectedIndex=0
  $('term').replaceChildren()
  update()
}
for(const id of ['d0','d1','d2','row','term'])$(id).oninput=update
$('reset').click()
