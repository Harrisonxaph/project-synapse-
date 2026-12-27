from math import sqrt


def compare(a, b):
    if not a or len(a) != len(b):
        raise ValueError('incompatible vectors')
    dot = sum(x*y for x,y in zip(a,b))
    left = sqrt(sum(x*x for x in a))
    right = sqrt(sum(y*y for y in b))
    distance = sqrt(sum((x-y)**2 for x,y in zip(a,b)))
    cosine = dot/(left*right) if left and right else None
    return dot, cosine, distance


def arrays(a,b):
    import numpy as np
    x,y = np.array(a,dtype=float),np.array(b,dtype=float)
    lengths = np.linalg.norm(x)*np.linalg.norm(y)
    return x@y, (x@y)/lengths if lengths else None, np.linalg.norm(x-y)
