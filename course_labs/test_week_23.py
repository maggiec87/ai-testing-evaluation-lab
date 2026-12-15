from .week_23 import compare_runs
import pytest
def test_regression(): assert compare_runs({'a':.9,'b':.8},{'a':.9,'b':.6})['regressions']==['b']
def test_tolerance(): assert compare_runs({'a':.8},{'a':.79},.02)['regressions']==[]
def test_mismatch():
 with pytest.raises(ValueError): compare_runs({'a':1},{'b':1})
