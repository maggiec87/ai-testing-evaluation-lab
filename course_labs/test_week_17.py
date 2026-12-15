from .week_17 import missing_document_fields,is_stale
import pytest
def test_fields(): assert missing_document_fields({'document_id':'d','text':'x','updated_at':'today','access_group':'staff'})==[]
def test_age(): assert not is_stale(30,30) and is_stale(31,30)
def test_invalid():
 with pytest.raises(ValueError): is_stale(-1,30)
