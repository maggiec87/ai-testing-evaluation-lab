REQUIRED=('case_id','input','expected_behavior')
def validate_case(case): return [k for k in REQUIRED if not str(case.get(k,'')).strip()]

def weighted_score(criteria,weights):
    if not criteria or set(criteria)!=set(weights) or sum(weights.values())<=0 or any(v<0 for v in weights.values()): raise ValueError('invalid rubric')
    return sum(weights[k] for k,v in criteria.items() if v)/sum(weights.values())
