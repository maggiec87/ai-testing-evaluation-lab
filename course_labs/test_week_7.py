from .week_07 import classify_age,boundary_values
import pytest
def test_partition(): assert [classify_age(x) for x in (8,15,20)]==['child','teen','adult']
def test_boundary(): assert boundary_values(13,17)==[12,13,14,16,17,18]
def test_invalid():
 with pytest.raises(ValueError): classify_age(-1)
