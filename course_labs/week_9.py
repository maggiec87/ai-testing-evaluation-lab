def normalize_name(value):
    if not isinstance(value,str): raise TypeError('text required')
    value=' '.join(value.split())
    if not value: raise ValueError('blank')
    return value
