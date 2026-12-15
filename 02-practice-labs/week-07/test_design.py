"""Week 7: equivalence partitions and boundary-value test design."""
def classify_age(value: int) -> str:
    if not isinstance(value, int): raise TypeError("age must be an integer")
    if value < 0: raise ValueError("age cannot be negative")
    if value < 13: return "child"
    if value < 18: return "teen"
    return "adult"

def boundary_values(minimum: int, maximum: int) -> list[int]:
    if minimum > maximum: raise ValueError("minimum must not exceed maximum")
    return [minimum - 1, minimum, minimum + 1, maximum - 1, maximum, maximum + 1]
