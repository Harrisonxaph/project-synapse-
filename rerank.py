def rerank(texts, query, limit):
    terms = query.lower().split()
    pairs = []
    for i,text in enumerate(texts[:limit]):
        words = text.lower().split()
        hit = bool(terms) and any(words[j:j+len(terms)] == terms for j in range(len(words)))
        pairs.append((i,hit))
    return sorted(pairs,key=lambda pair:pair[1],reverse=True)
