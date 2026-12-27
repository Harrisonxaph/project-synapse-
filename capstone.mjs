import {research} from './research.mjs'
import {metrics} from './evaluation.mjs'
export function experiment(docs,labels,config){
  if(!docs.length||!labels.length||!labels.every(id=>docs.some(d=>d.id===id)))throw Error('Select a collection and label relevant sources.')
  function evaluate(settings){
    const report=research(docs,settings)
    const order=[...new Set(report.results.map(r=>r.source))]
    return {...report,order,metrics:metrics(order,labels,settings.k)}
  }
  const baseline=evaluate({...config,weight:1,prefer:false})
  const revised=evaluate(config)
  return {schema:'synapse-project-1',docs,labels,baseline,revised,
    difference:revised.metrics.ndcg-baseline.metrics.ndcg}
}
