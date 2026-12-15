def accessible_name(label=None,placeholder=None):
    for value in (label,placeholder):
        if value and value.strip(): return value.strip()
    return None

def retryable(error,attempt,limit):
    if attempt<1 or limit<1: raise ValueError('invalid attempts')
    return error in {'temporary_network','server_busy'} and attempt<limit
