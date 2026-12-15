def success_rate(outcomes):
    if not outcomes: raise ValueError('empty outcomes')
    return sum(outcomes)/len(outcomes)

def tool_accuracy(expected,actual):
    if not expected or len(expected)!=len(actual): raise ValueError('unequal lengths')
    return sum(a==e for e,a in zip(expected,actual))/len(expected)

def approval_required(action): return action in {'delete','purchase','send_external','change_permissions'}
