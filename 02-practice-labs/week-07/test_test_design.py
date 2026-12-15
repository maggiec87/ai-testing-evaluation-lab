import pytest
from test_design import classify_age, boundary_values

@pytest.mark.parametrize("age,expected", [(8,"child"),(13,"teen"),(17,"teen"),(18,"adult")])
def test_age_partitions(age, expected): assert classify_age(age) == expected

def test_negative_age():
    with pytest.raises(ValueError): classify_age(-1)

def test_boundary_values(): assert boundary_values(13,17) == [12,13,14,16,17,18]

def test_invalid_range():
    with pytest.raises(ValueError): boundary_values(5,1)
