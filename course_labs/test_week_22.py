from .week_22 import coverage_summary,release_gate
import pytest
def test_coverage(): assert coverage_summary({'login','profile'},{'login'})['coverage']==.5
def test_gate(): assert release_gate(1,0) and not release_gate(1,1)
def test_empty():
 with pytest.raises(ValueError): coverage_summary(set(),set())
