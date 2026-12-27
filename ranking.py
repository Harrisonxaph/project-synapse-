"""Whitespace tokens and literal case, as in Case 003."""
from collections import Counter


def score(words, term):
    counts = {}
    for word in words:
        counts[word] = counts.get(word, 0) + 1
    return counts.get(term, 0)


def rank(documents, term):
    scores = {}
    for index, text in enumerate(documents):
        words = text.split()
        value = score(words, term)
        assert value == Counter(words)[term]
        if value:
            scores[index] = value
    return sorted(scores, key=scores.get, reverse=True)


if __name__ == '__main__':
    print(rank(['robot dog', 'robot robot arm', 'dog', 'robot lab'], 'robot'))
