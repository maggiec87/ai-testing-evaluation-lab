import pytest
from test_strategy import classify_test, risk_score

@pytest.mark.parametrize("kind,expected", [("functional","functional"),("performance","non-functional"),("security","non-functional")])
def test_classify_test(kind, expected): assert classify_test(kind) == expected

def test_unknown_test_kind():
    with pytest.raises(ValueError): classify_test("unknown")

def test_risk_score(): assert risk_score(4, 5) == 20

def test_risk_score_rejects_out_of_range():
    with pytest.raises(ValueError): risk_score(0, 3)
