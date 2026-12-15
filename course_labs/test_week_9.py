from .week_09 import normalize_name
import pytest
def test_normalize(): assert normalize_name('  Office  AP ')=='Office AP'
def test_blank():
 with pytest.raises(ValueError): normalize_name(' ')
def test_type():
 with pytest.raises(TypeError): normalize_name(None)
