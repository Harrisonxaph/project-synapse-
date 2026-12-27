import {experiment} from './capstone.mjs'
self.onmessage=({data})=>{
  try{self.postMessage(experiment(data.docs,data.labels,data.config))}
  catch(error){self.postMessage({error:error.message})}
}
