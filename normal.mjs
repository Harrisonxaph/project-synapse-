import fold from './fold.mjs'
// Python str.isspace includes four control separators and excludes BOM.
const space = /[\p{White_Space}\u001c-\u001f]+/gu
export function tokens(value){
  return value.split(space).filter(Boolean)
}
export function normal(text,{mode,trim,punctuation,spaces}){
  const frames=[]
  function step(code,value,note){
    frames.push({code,value,note})
    return value
  }
  let value=step('text = '+JSON.stringify(text),text,'Assign the original string. The source stays intact.')
  if(mode!=='keep') value=step('text = text.'+mode+'()',mode==='lower'?value.toLowerCase():
    Array.from(value,c=>Object.hasOwn(fold,c)?fold[c]:c).join(''),
    'The dot selects a string method. Empty parentheses call it. Save the returned copy or the name still refers to the original. Lower changes capitals. Casefold also merges forms like ß and ss.')
  if(trim) value=step('text = text.strip()',value.replace(/^[\p{White_Space}\u001c-\u001f]+|[\p{White_Space}\u001c-\u001f]+$/gu,''),
    'Remove whitespace at the edges. Spaces inside remain. The quotes in the value display make edges visible.')
  for(const p of punctuation) value=step('text = text.replace("'+p+'", " ")',value.replaceAll(p,' '),
    'The two arguments separated by a comma mean find this mark and replace every copy with a space. Deleting it would fuse neighbouring words.')
  const parts=step('words = text.split()',tokens(value),
    'Split at runs of whitespace. The result is a list of strings. Repeated spaces and edge spaces disappear from this list.')
  if(spaces) value=step('text = " ".join(words)',parts.join(' '),
    'The string before the dot supplies one separator. The list in parentheses supplies pieces. Joining cannot recover the old spacing.')
  return {value,parts,frames}
}
export function compare(docs,q,options){
  const query=normal(q,options)
  const valid=query.parts.length>0 && (!options.word||query.parts.length===1)
  return {query,valid,rows:docs.map(doc=>{
    const result=normal(doc,options)
    return {...result,original:doc,before:!!q&&doc.includes(q),
      after:valid&&(options.word?result.parts.includes(query.parts[0]):result.value.includes(query.value))}
  })}
}
