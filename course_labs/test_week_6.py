from .week_06 import risk_score,classify_test
import pytest
def test_risk(): assert risk_score(4,5)==20
def test_kind(): assert classify_test('security')=='non-functional'
def test_invalid():
 with pytest.raises(ValueError): risk_score(0,2)
