import math


def score(docs, query, k=1.2, b=0.75):
    words = [doc.split() for doc in docs]
    n = len(words)
    avg = sum(map(len, words)) / n if n else 0
    scores = []
    for row in words:
        total = 0
        for term in dict.fromkeys(query.split()):
            tf = row.count(term)
            if not tf:
                continue
            df = sum(term in other for other in words)
            idf = math.log(1 + (n - df + 0.5) / (df + 0.5))
            penalty = k * (1 - b + b * len(row) / avg)
            total += idf * tf * (k + 1) / (tf + penalty)
        scores.append(total)
    return scores
