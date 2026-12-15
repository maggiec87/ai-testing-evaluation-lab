"""Week 8: validate a concise, reproducible defect report."""
REQUIRED = ("title", "environment", "steps", "expected", "actual")
def validate_bug_report(report: dict) -> list[str]:
    missing = [field for field in REQUIRED if not str(report.get(field, "")).strip()]
    return missing

def priority_from_severity(severity: str, user_impact: str) -> str:
    severity = severity.lower(); user_impact = user_impact.lower()
    if severity not in {"critical","major","minor"}: raise ValueError("invalid severity")
    if user_impact not in {"high","medium","low"}: raise ValueError("invalid user impact")
    if severity == "critical" or (severity == "major" and user_impact == "high"): return "P1"
    if severity == "major" or user_impact == "high": return "P2"
    return "P3"
