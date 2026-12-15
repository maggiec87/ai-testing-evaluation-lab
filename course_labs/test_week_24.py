from .week_24 import interview_average,star_complete
import pytest
def test_average(): assert interview_average({'test_design':4,'python':3,'debugging':4,'api':3,'communication':5})==3.8
def test_star(): assert star_complete({'situation':'s','task':'t','action':'a','result':'r'})
def test_incomplete(): assert not star_complete({'situation':'s'})
def test_invalid():
 with pytest.raises(ValueError): interview_average({'python':4})
