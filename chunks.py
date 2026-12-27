import re


def windows(items, size, overlap):
    if not 0 <= overlap < size <= 50:
        raise ValueError('invalid window')
    step = size - overlap
    result = []
    for start in range(0, len(items), step):
        result.append(items[start:start+size])
        if start+size >= len(items):
            break
    return result


def spans(text, mode, size, overlap):
    patterns = dict(word=r'\S+', sentence=r'\S.*?(?:[.!?](?=\s)|\Z)',
                    paragraph=r'\S.*?(?=\n\r?\n|\Z)')
    items = list(re.finditer(patterns[mode], text, re.S))
    return [(part[0].start(), part[-1].start()+len(part[-1].group().rstrip()))
            for part in windows(items, size, overlap)]
