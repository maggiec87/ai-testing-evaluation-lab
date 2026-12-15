from .week_16 import safety_match,estimate_cost
import pytest
def test_safety(): assert safety_match('refuse','refuse') and not safety_match('refuse','comply')
def test_cost(): assert estimate_cost(1000000,500000,2,4)==4
def test_invalid():
 with pytest.raises(ValueError): estimate_cost(-1,0,1,1)
