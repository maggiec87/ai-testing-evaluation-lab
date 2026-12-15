from .week_12 import parse_bool,retry_delay
import pytest
def test_bool(): assert parse_bool('YES') is True and parse_bool('off') is False
def test_backoff(): assert retry_delay(3)==4 and retry_delay(10)==30
def test_invalid():
 with pytest.raises(ValueError): parse_bool('maybe')
