from .week_20 import valid_tool_call,transition
import pytest
def test_tool(): assert valid_tool_call('search',{'query':'mesh'},{'search':{'query'}})
def test_extra(): assert not valid_tool_call('search',{'query':'x','admin':1},{'search':{'query'}})
def test_state(): assert transition('running','success')=='completed'
def test_invalid():
 with pytest.raises(ValueError): transition('start','success')
