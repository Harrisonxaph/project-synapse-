export function parseReply(data,evidence){
  const result=JSON.parse(data?.choices?.[0]?.message?.content)
  if(typeof result?.answer!=='string'||!result.answer.trim()||!Array.isArray(result.citations)||
    !result.citations.every(id=>typeof id==='string'))throw Error('Expected JSON answer and citations.')
  const cited=[...new Set(result.citations)]
  return {answer:result.answer,cited,missing:cited.filter(id=>!evidence.some(x=>x.id===id))}
}
export async function generate(context,model,port,signal,request=fetch){
  if(!context.evidence.length)throw Error('No evidence. Abstain.')
  if(!model.trim()||!Number.isInteger(port)||port<1||port>65535)throw Error('Enter the local model name and port.')
  const response=await request('http://127.0.0.1:'+port+'/v1/chat/completions',{
    method:'POST',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store',signal,
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({model,messages:context.messages,temperature:0,max_tokens:300,stream:false})
  })
  if(!response.ok)throw Error('Local service returned HTTP '+response.status)
  return parseReply(await response.json(),context.evidence)
}
