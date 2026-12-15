def risk_score(likelihood, impact):
    if not 1<=likelihood<=5 or not 1<=impact<=5: raise ValueError('ratings must be 1..5')
    return likelihood*impact

def classify_test(kind):
    if kind=='functional': return 'functional'
    if kind in {'performance','security','usability'}: return 'non-functional'
    raise ValueError('unknown test kind')
