import {tokens} from './normal.mjs'

export function rank(documents,query){
  const terms=tokens(query)
  if(terms.length!==1)throw Error('Use exactly one nonblank word.')
  const term=terms[0]
  return documents.map((text,index)=>{
    const words=tokens(text)
    const counts=new Map()
    const events=[]
    for(const word of words){
      const before=counts.get(word)??0
      counts.set(word,before+1)
      events.push({word,before})
    }
    return {index,text,events,words,score:counts.get(term)??0,term}
  }).sort((a,b)=>b.score-a.score||a.index-b.index)
}
export function lesson(row){
  const {words,term,events,score}=row
  const counts=new Map()
  const frames=[]
  function add(line,value,type,note){
    frames.push({code:lines[line],line,value,type,note})
  }
  const lines=['def score(words, term):','    counts = {}','    for word in words:',
    '        counts[word] = counts.get(word, 0) + 1','    return counts.get(term, 0)',
    'points = score(words, term)']
  add(0,'score','function','def gives a reusable set of instructions a name. Parentheses list two parameters separated by a comma. The colon starts the body. Python waits for a call.')
  add(5,{words,term},'arguments','Call score with a list and one string. These inputs fill the parameter names. Assignment to points waits for the result.')
  add(1,{},'dict','Four spaces put this inside the function. Braces create an empty dictionary. Start fresh on each call or counts can leak across notes.')
  events.forEach(({word,before},index)=>{
    add(2,word,'str','Index '+index+' · visit word '+(index+1)+' of '+words.length+'. The loop selects one list item.')
    counts.set(word,before+1)
    add(3,Object.fromEntries(counts),'dict','Eight spaces repeat this update for each item. The dot calls get. Look up '+JSON.stringify(word)+', using 0 if missing. '+before+' + 1 = '+(before+1)+'. Square brackets store the new value under that key.')
  })
  add(4,score,'int','Back at four spaces, return sends the final integer to the caller. An absent key gives 0. Returning inside the loop would stop too soon.')
  add(5,score,'int','The returned number is now assigned to points. Printing alone would display text and leave the caller without a usable score.')
  return {frames,lines}
}
