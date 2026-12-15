from .week_14 import validate_case,weighted_score
import pytest
def test_case(): assert validate_case({'case_id':'1','input':'q','expected_behavior':'a'})==[]
def test_score(): assert weighted_score({'correct':True,'clear':False},{'correct':3,'clear':1})==.75
def test_invalid():
 with pytest.raises(ValueError): weighted_score({'a':True},{'a':0})
