import io
import json
import subprocess
from contextlib import redirect_stdout

import unittest
from reference import search


CASES = [
    (["Indie", "Moon", "Indie"], "Ind"),
    (["Indie"], "indie"), (["", "🎾🎾", "月🎾"], "🎾"), ([], "x"),
    (["é", "é"], "é"), (["a b"], " ")
]
def test_trace(docs, q):
    js = """import {trace} from './engine.mjs'
    console.log(JSON.stringify(trace(...JSON.parse(process.argv[1]))))"""
    steps = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", js, json.dumps([docs, q])]))
    with redirect_stdout(io.StringIO()) as output:
        search(docs, q)
    assert steps[-1]["output"] == output.getvalue().splitlines()
    assert steps[0]["variables"] == {}
    assert steps[1]["variables"] == {"documents": docs}
    assert steps[2]["variables"]["query"] == q
    cursor = 3
    for i, doc in enumerate(docs):
        assert steps[cursor]["index"] == i
        assert steps[cursor]["variables"]["document"] == doc
        assert steps[cursor+1]["condition"] == (q in doc)
        cursor += 2
        if q in doc:
            assert steps[cursor]["line"] == 5
            cursor += 1
    assert cursor == len(steps)-1


def test_invalid():
    assert "" in "anything"
    with unittest.TestCase().assertRaises(ValueError):
        search(["anything"], "")
    subprocess.run(["node", "--input-type=module", "-e", """
    import assert from 'node:assert/strict'
    import {trace,sample} from './engine.mjs'
    assert.throws(()=>trace(sample,''))
    assert.throws(()=>trace([1],'x'))
    assert.throws(()=>trace(sample,null))
    assert.throws(()=>sample[0]='changed')
    """], check=True)

if __name__ == '__main__':
    for docs, q in CASES:
        test_trace(docs, q)
    test_invalid()
    print("Reference checks passed")
