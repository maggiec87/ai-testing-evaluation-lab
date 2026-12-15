from .week_10 import classify_status
import pytest
@pytest.mark.parametrize('code,result',[(200,'success'),(302,'redirect'),(404,'client_error'),(503,'server_error')])
def test_status(code,result): assert classify_status(code)==result
def test_invalid():
 with pytest.raises(ValueError): classify_status(99)
