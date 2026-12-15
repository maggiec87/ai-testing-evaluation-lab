from .week_08 import missing_bug_fields,priority
import pytest
def test_missing(): assert missing_bug_fields({'title':'bug'})==['environment','steps','expected','actual']
def test_priority(): assert priority('major','high')=='P1'
def test_invalid():
 with pytest.raises(ValueError): priority('urgent','high')
