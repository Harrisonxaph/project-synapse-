def assemble(rows, budget, count):
    seen = set()
    evidence = []
    for index,text in rows:
        words = text.split()
        key = ' '.join(words)
        if not key or key in seen or not budget or len(evidence) >= count:
            continue
        kept = words[:budget]
        evidence.append(dict(id=f'P{index+1}',text=' '.join(kept),truncated=len(kept)<len(words)))
        budget -= len(kept)
        seen.add(key)
    return evidence
