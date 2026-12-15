"""Week 6: classify test activities and prioritize risk."""
def classify_test(test_kind: str) -> str:
    mapping = {"functional": "functional", "performance": "non-functional", "usability": "non-functional", "security": "non-functional"}
    key = test_kind.strip().lower()
    if key not in mapping:
        raise ValueError(f"Unknown test kind: {test_kind}")
    return mapping[key]

def risk_score(likelihood: int, impact: int) -> int:
    if not 1 <= likelihood <= 5 or not 1 <= impact <= 5:
        raise ValueError("likelihood and impact must be between 1 and 5")
    return likelihood * impact
