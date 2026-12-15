def coverage_summary(required,tested):
    if not required: raise ValueError('empty scope')
    covered=required&tested
    return {'covered':sorted(covered),'missing':sorted(required-tested),'coverage':len(covered)/len(required)}

def release_gate(coverage,failures): return 0<=coverage<=1 and failures==0 and coverage>=.9
