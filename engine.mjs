export const sample = Object.freeze([
  "Indie enjoys playing outside", "The Moon orbits Earth", "Indie likes tennis balls",
  "Indie is a Labrador", "A rocket carries a lunar probe", "Football starts with a kick",
  "A Python list stores items", "The robot follows a line", "Scientists discover a comet",
  "Python guides the robot"
])
export function trace(documents, query) {
  if (!Array.isArray(documents) || !documents.every(x => typeof x === 'string')
      || typeof query !== 'string' || !query.length) throw Error('Enter at least one character.')
  const steps = [], variables = {}, output = []
  let index = -1, condition = null
  function add(line, note) {
    steps.push({line, note, index, condition, variables:{...variables}, output:[...output]})
  }
  add(0, 'Ready. Read down the program, one instruction at a time.')
  variables.documents = [...documents]
  add(1, 'Store the complete ordered list under the name documents.')
  variables.query = query
  add(2, 'Give the search text a name so we can reuse it.')
  documents.forEach((document, i) => {
    index = i
    condition = null
    variables.document = document
    add(3, 'Take item '+(i+1)+' and assign it to document. Here in visits each item.')
    condition = document.includes(query)
    add(4, condition ? 'True. The exact characters occur together. Enter the indented block.'
      : 'False. Skip print and return to the loop. Check spelling and capitals.')
    if (condition) {
      output.push(document)
      add(5, 'Print the entire matching string once, even if the query occurs twice.')
    }
  })
  index = documents.length
  condition = null
  add(0, 'Finished. No more items. Printed '+output.length+' of '+documents.length+'.')
  return steps
}
