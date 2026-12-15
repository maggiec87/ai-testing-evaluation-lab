def classify_age(age):
    if age<0: raise ValueError('negative age')
    return 'child' if age<13 else 'teen' if age<18 else 'adult'

def boundary_values(low,high):
    if low>high: raise ValueError('invalid range')
    return [low-1,low,low+1,high-1,high,high+1]
