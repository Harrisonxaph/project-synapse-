from math import log2


def metrics(order, labels, k):
    ranks = [i for i,key in enumerate(order[:k],1) if key in labels]
    dcg = sum(1/log2(r+1) for r in ranks)
    ideal = sum(1/log2(r+1) for r in range(1,min(k,len(labels))+1))
    return [len(ranks)/k, len(ranks)/len(labels), int(bool(ranks)),
            1/ranks[0] if ranks else 0, dcg/ideal]
