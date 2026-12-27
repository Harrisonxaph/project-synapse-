import {research} from './research.mjs'
self.onmessage=({data})=>{
  try{self.postMessage(research(data.docs,data.config))}
  catch(error){self.postMessage({error:error.message})}
}
