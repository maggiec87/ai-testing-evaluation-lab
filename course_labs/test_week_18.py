from .week_18 import precision_at_k,recall_at_k,reciprocal_rank
import pytest
def test_precision(): assert precision_at_k(['a','x','b'],{'a','b'},3)==pytest.approx(2/3)
def test_recall(): assert recall_at_k(['a','x'],{'a','b'},2)==.5
def test_mrr(): assert reciprocal_rank(['x','b'],{'a','b'})==.5
def test_invalid():
 with pytest.raises(ValueError): precision_at_k([],set(),0)
