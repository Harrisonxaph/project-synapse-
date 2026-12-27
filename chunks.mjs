// Source offsets count Unicode code points, matching Python string slices.
export function segment(text,mode){
  const chars=Array.from(text)
  const units=[]
  const white=c=>/[\p{White_Space}\u001c-\u001f]/u.test(c)
  let start=-1,end=0
  function flush(){
    if(start>=0)units.push({start,end,text:chars.slice(start,end).join('')})
    start=-1
  }
  for(let i=0;i<chars.length;i++){
    const c=chars[i]
    if(white(c)){
      if(mode==='word'||(mode==='paragraph'&&c==='\n'&&/^\r?\n/.test(chars.slice(i+1,i+3).join(''))))flush()
    }else{
      if(start<0)start=i
      end=i+1
      if(mode==='sentence'&&'.!?'.includes(c)&&(i+1===chars.length||white(chars[i+1])))flush()
    }
  }
  flush()
  return units
}
export function chunk(doc,mode,size,overlap){
  if(![size,overlap].every(Number.isInteger)||size<1||size>50||overlap<0||overlap>=size)
    throw Error('Use whole numbers. Size must be 1–50 and overlap must be smaller than size and at least zero.')
  const units=segment(doc.text,mode)
  const chars=Array.from(doc.text),chunks=[]
  for(let i=0;i<units.length;i+=size-overlap){
    const stop=Math.min(i+size,units.length)
    const start=units[i].start,end=units[stop-1].end
    chunks.push({id:[doc.id,doc.version,mode,size,overlap,start,end].join('/'),
      start,end,i,stop,text:chars.slice(start,end).join('')})
    if(stop===units.length)break
  }
  return {chunks,units}
}
