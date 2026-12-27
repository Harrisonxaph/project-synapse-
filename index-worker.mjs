import {build} from './indexing.mjs'
self.onmessage=e=>self.postMessage(build(e.data))
