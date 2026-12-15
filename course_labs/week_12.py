def parse_bool(value):
    value=value.strip().lower()
    if value in {'true','yes','1','on'}: return True
    if value in {'false','no','0','off'}: return False
    raise ValueError('invalid boolean')

def retry_delay(attempt,base=1,cap=30):
    if attempt<1 or base<0 or cap<0: raise ValueError('invalid retry')
    return min(base*2**(attempt-1),cap)
