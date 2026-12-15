def precision_at_k(retrieved,relevant,k):
    if k<1: raise ValueError('k must be positive')
    return sum(x in relevant for x in retrieved[:k])/k

def recall_at_k(retrieved,relevant,k):
    if k<1: raise ValueError('k must be positive')
    return 1.0 if not relevant else len(set(retrieved[:k])&relevant)/len(relevant)

def reciprocal_rank(retrieved,relevant):
    for rank,item in enumerate(retrieved,1):
        if item in relevant: return 1/rank
    return 0.0
