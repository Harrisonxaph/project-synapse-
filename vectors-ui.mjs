import {measure,nearest} from './vectors.mjs'
import {player,$} from './player.mjs'
const inspect=player($('player'))
const routes=[[6,8],[3,3],[-3,4],[0,0]]
const fmt=x=>x===null?'undefined':Number(x.toFixed(5))
$('candidate').replaceChildren(...routes.map(r=>new Option(JSON.stringify(r))))
function update(){
  const a=[+$('x').value,+$('y').value],b=routes[$('candidate').selectedIndex]
  $('east').value=a[0]
  $('north').value=a[1]
  for(const [id,p] of [['arrow',a],['other',b]]){
    $(id).setAttribute('x2',p[0])
    $(id).setAttribute('y2',p[1])
  }
  $('tip').setAttribute('cx',a[0])
  $('tip').setAttribute('cy',a[1])
  $('pairs').textContent='Cyan query ['+a+'] · Violet route ['+b+']'
  const {dot,products,lengthA,lengthB,cosine,deltas,distance}=measure(a,b)
  const ordered=nearest(a,routes,$('metric').value)
  $('results').replaceChildren()
  ordered.forEach(({index,value},i)=>{
    const item=document.createElement('li')
    item.textContent='['+routes[index]+'] · '+fmt(value)+(i<+$('k').value?' · kept':' · below K')
    if(i<+$('k').value)item.className='hit'
    $('results').append(item)
  })
  if(!ordered.length)$('results').textContent='No direction for this query.'
  $('working').textContent=[
    'Dot = '+products.join(' + ')+' = '+dot,
    ...[a,b].map(v=>'Length = √('+v.map(x=>x*x).join(' + ')+') ≈ '+fmt(Math.hypot(...v))),
    'Cosine = '+dot+' / ('+fmt(lengthA)+' × '+fmt(lengthB)+') → '+fmt(cosine),
    'Gap = √('+deltas.join(' + ')+') ≈ '+fmt(distance)
  ].join('\n')
  const frame=(code,value,note,type='float')=>({code,value,note,type})
  inspect([
    frame('from math import sqrt','sqrt','Import square root, the positive or zero length whose square gives the input.','function'),
    frame('a = ['+a+']',a,'Store east then north for the query.','list'),
    frame('b = ['+b+']',b,'Store the route using the same axes.','list'),
    frame('dot = a[0]*b[0] + a[1]*b[1]',dot,'Pair the east values, then the north values. Add the products.','int'),
    frame('left = sqrt(a[0]**2 + a[1]**2)',lengthA,'Two stars raise to a power. Squaring means multiplying a value by itself.'),
    frame('right = sqrt(b[0]**2 + b[1]**2)',lengthB,'Apply the same operation to the candidate.'),
    frame('cosine = dot/(left*right) if left and right else None',cosine,'Both lengths must be nonzero. Otherwise Python returns None, shown as null here.',cosine===null?'NoneType':'float'),
    frame('gap = sqrt((a[0]-b[0])**2 + (a[1]-b[1])**2)',distance,'Subtract each pair before squaring. This is the length between endpoints.')
  ])
}
for(const id of ['x','y','metric','k','candidate'])$(id).oninput=update
update()
