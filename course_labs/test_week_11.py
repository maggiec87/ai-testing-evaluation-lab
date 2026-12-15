from .week_11 import accessible_name,retryable
import pytest
def test_name(): assert accessible_name(' Save ','Search')=='Save'
def test_fallback(): assert accessible_name(None,'Search')=='Search'
def test_retry(): assert retryable('server_busy',1,3) and not retryable('selector_missing',1,3)
def test_invalid():
 with pytest.raises(ValueError): retryable('server_busy',0,3)
