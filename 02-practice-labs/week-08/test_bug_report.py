import pytest
from bug_report import validate_bug_report, priority_from_severity

def test_complete_report():
    report = dict(title="Login fails", environment="Chrome", steps="1. Open login", expected="Dashboard", actual="Error")
    assert validate_bug_report(report) == []

def test_missing_fields(): assert "actual" in validate_bug_report({"title":"Bug"})

@pytest.mark.parametrize("severity,impact,expected", [("critical","low","P1"),("major","high","P1"),("major","low","P2"),("minor","low","P3")])
def test_priority(severity, impact, expected): assert priority_from_severity(severity, impact) == expected

def test_invalid_severity():
    with pytest.raises(ValueError): priority_from_severity("urgent","high")
