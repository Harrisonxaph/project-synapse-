export const limit=100000
export const bytes=s=>new TextEncoder().encode(s).length
function requireThat(test,message='Invalid library format'){
  if(!test)throw Error(message)
}
function csv(text){
  const rows=[]
  let field='',row=[],quoted=false,closed=false
  for(let i=0;i<=text.length;i++){
    const c=text[i]??'\n'
    if(quoted){
      if(c!=='"') field+=c
      else if(text[i+1]==='"'){field+=c;i++}
      else{quoted=false;closed=true}
    }else if(c===','||c==='\n'||c==='\r'){
      row.push(field)
      field=''
      closed=false
      if(c===',')continue
      if(c==='\r'&&text[i+1]==='\n')i++
      if(row.length>1||row[0])rows.push(row)
      row=[]
    }else{
      requireThat(!closed,'Unexpected character after quote')
      if(c==='"'){
        requireThat(!field,'Unexpected quote')
        quoted=true
      }else field+=c
    }
  }
  const header=rows.shift()
  requireThat(!quoted&&header?.length===2&&header[0]==='title'&&header[1]==='text','Use title,text headers and close all quotes')
  return rows.map(fields=>{
    requireThat(fields.length===2,'Each row needs two fields')
    return {title:fields[0],text:fields[1]}
  })
}
function validate(record){
  requireThat(typeof record?.title==='string'&&record.title.trim()&&record.title.length<=160
    &&typeof record.text==='string'&&record.text.trim()&&bytes(record.text)<=limit,
    'Use nonblank titles up to 160 characters and text up to 100,000 bytes.')
}
export function ingest(name,text,pasted=false){
  requireThat(bytes(text)<=limit,'Import exceeds 100,000 bytes')
  const format=pasted?'paste':name.split('.').pop().toLowerCase()
  requireThat(pasted||['txt','csv','json'].includes(format),'Choose TXT, CSV or JSON')
  const rows=format==='csv'?csv(text):format==='json'?JSON.parse(text):[{title:name,text}]
  requireThat(Array.isArray(rows)&&rows.length&&rows.length<=100,'Use 1–100 records in an array')
  return rows.map((record,i)=>{
    validate(record)
    return {title:record.title,text:record.text,id:crypto.randomUUID(),version:1,
      source:pasted?'Paste':name,format,record:i+1,created:new Date().toISOString()}
  })
}
export function check(records){
  requireThat(Array.isArray(records)&&records.length<=100&&bytes(JSON.stringify(records))<=1500000,
    'Library limit is 100 notes and 1.5 MB of JSON.')
  const ids=new Set()
  return records.map(r=>{
    validate(r)
    requireThat(typeof r.id==='string'&&/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(r.id)
      &&!ids.has(r.id)&&r.version===1&&typeof r.created==='string'&&Number.isFinite(Date.parse(r.created))
      &&typeof r.source==='string'&&r.source.length<=255&&Number.isSafeInteger(r.record)&&r.record>0
      &&['txt','csv','json','paste'].includes(r.format))
    ids.add(r.id)
    const {title,text,id,version,source,format,record,created}=r
    return {title,text,id,version,source,format,record,created}
  })
}
export function transaction(change){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('synapse-library',1)
    open.onupgradeneeded=()=>open.result.createObjectStore('collection')
    open.onerror=()=>reject(open.error)
    open.onsuccess=()=>{
      const db=open.result
      const tx=db.transaction('collection',change?'readwrite':'readonly')
      const store=tx.objectStore('collection')
      const read=store.get('notes')
      let result
      read.onsuccess=()=>{
        try{
          const previous=read.result??[]
          result=check(change?change(previous):previous)
          if(change){store.delete('vectors');store.delete('research');store.delete('draft');store.put(result,'notes')}
        }catch(error){reject(error);tx.abort()}
      }
      tx.oncomplete=()=>{db.close();resolve(result)}
      tx.onabort=()=>{db.close();reject(tx.error??Error('Storage unavailable'))}
    }
  })
}

// Compare the exact snapshot at commit time. Even a same-ID restore invalidates work.
export async function artifact(key,snapshot,value){
  const open=indexedDB.open('synapse-library',1)
  return new Promise((resolve,reject)=>{
    open.onerror=()=>reject(open.error)
    open.onupgradeneeded=()=>open.result.createObjectStore('collection')
    open.onsuccess=()=>{
      const db=open.result
      const tx=db.transaction('collection',value===undefined?'readonly':'readwrite')
      const store=tx.objectStore('collection')
      const notes=store.get('notes'),prior=store.get(key)
      notes.onsuccess=()=>{
        if(JSON.stringify(check(notes.result??[]))!==JSON.stringify(snapshot)){tx.abort();return}
        if(value!==undefined)store.put(value,key)
      }
      tx.onabort=()=>{db.close();reject(tx.error??Error('Collection changed. Reload and retry.'))}
      tx.oncomplete=()=>{db.close();resolve(value??prior.result)}
    }
  })
}
