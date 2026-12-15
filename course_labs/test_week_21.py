from .week_21 import success_rate,tool_accuracy,approval_required
import pytest
def test_rate(): assert success_rate([True,False,True])==2/3
def test_accuracy(): assert tool_accuracy(['search','open'],['search','delete'])==.5
def test_approval(): assert approval_required('delete') and not approval_required('search')
def test_empty():
 with pytest.raises(ValueError): success_rate([])
