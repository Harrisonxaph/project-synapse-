export const $=id=>document.getElementById(id)
export function player(host){
  host.innerHTML=`<div id="frames"></div><div class="controls">
    <button id="prev">Previous</button><button class="primary" id="advance">Next</button>
    <button id="auto">Play</button><button id="again">Restart</button>
    <select id="rate" aria-label="Speed"><option value="2000">0.5×</option><option selected value="1000">1×</option><option value="500">2×</option></select></div>
    <div class="readout" role="status" id="values"></div><p id="explain"></p>
    <details><summary>History</summary><pre id="log"></pre></details>`
  const nodes={}
  for(const element of host.querySelectorAll('[id]')){
    nodes[element.id]=element
    if(host.id!=='player')element.id=host.id+'-'+element.id
  }
  const $=id=>nodes[id]
  let frames=[],i=0,timer
  function stop(){
    clearInterval(timer)
    timer=null
    $('auto').textContent='Play'
  }
  function show(index,manual=true){
    i=index
    const end=i===frames.length-1
    if(manual||end)stop()
    const f=frames[i]
    Array.from($('frames').children).forEach((button,j)=>button.setAttribute('aria-current',j===(f.line??i)))
    $('prev').disabled=i===0
    $('advance').disabled=$('auto').disabled=end
    $('values').textContent='Step '+(i+1)+' · '+(f.type??(Array.isArray(f.value)?'list':'str'))+'　'+JSON.stringify(f.value)
      +'\nPrevious step　'+(i?JSON.stringify(frames[i-1].value):'—')
    $('explain').textContent=f.note
    $('log').textContent=frames.slice(0,i+1).map(x=>x.code+' → '+JSON.stringify(x.value)).join('\n')
  }
  $('prev').onclick=()=>show(i-1)
  $('advance').onclick=()=>show(i+1)
  $('again').onclick=()=>show(0)
  function play(){
    if(timer)return stop()
    $('auto').textContent='Pause'
    timer=setInterval(()=>show(i+1,false),Number($('rate').value))
  }
  $('auto').onclick=play
  $('rate').onchange=()=>{if(timer){stop();play()}}
  return (data,lines=data.map(x=>x.code))=>{
    frames=data
    $('frames').replaceChildren()
    lines.forEach((code,j)=>{
      const button=document.createElement('button')
      button.textContent=(j+1)+'  '+code
      button.onclick=()=>{const target=data.findIndex((x,k)=>(x.line??k)===j);if(target>=0)show(target)}
      button.disabled=!data.some((x,k)=>(x.line??k)===j)
      $('frames').append(button)
    })
    show(0)
  }
}
