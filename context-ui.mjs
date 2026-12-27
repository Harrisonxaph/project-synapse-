import {construct} from './context.mjs'
import {player,$} from './player.mjs'
export function contextStage(q,pairs){
  const result=construct(q,pairs,+$('budget').value,+$('count').value,$('reverse').checked)
  $('budgetLabel').value=$('budget').value
  $('usage').textContent=result.used+' evidence units used. '+result.log.join(' · ')
  $('prompt').textContent=JSON.stringify(result.messages,null,2)
  return result
}
export function setupContext(update){
  for(const id of ['budget','count','reverse'])$(id).oninput=update
  player($('context-player'))([
    {code:'def label(source, words):',value:'label',type:'function',note:'Define a function taking a source name and a list of strings.'},
    {code:'line = label("P2", ["moon", "rock"])',value:['P2',['moon','rock']],type:'arguments',note:'Call the function with two inputs. Wait to store the result.'},
    {code:'    text = " ".join(words)',value:'moon rock',note:'Join the words with a single space. Original spacing is lost.'},
    {code:'    return source + " " + text',value:'P2 moon rock',note:'Here plus connects strings instead of adding numbers. Omitting the space would glue the label to the text.'},
    {code:'line = label("P2", ["moon", "rock"])',value:'P2 moon rock',note:'Store the returned line. The live builder uses separate JSON fields to keep labels distinct.'}
  ].map((f,i)=>({...f,line:[0,3,1,2,3][i]})),['def label(source, words):','    text = " ".join(words)','    return source + " " + text','line = label("P2", ["moon", "rock"])'])
}
