"""Week 2 guided practice: decisions, Boolean logic, and loops."""


def classify_number(number):
    """Return 'positive', 'negative', or 'zero'."""
    if number > 0:
        return "positive"
    if number < 0:
        return "negative"
    return "zero"


def classify_http_status(status_code):
    """Classify a numeric HTTP status code into a broad category."""
    if 200 <= status_code <= 299:
        return "success"
    if 400 <= status_code <= 499:
        return "client_error"
    if 500 <= status_code <= 599:
        return "server_error"
    return "other"


def make_attempt_labels(max_attempts):
    """Return labels for a fixed number of attempts."""
    labels = []
    for attempt in range(1, max_attempts + 1):
        labels.append(f"Attempt {attempt}")
    return labels


if __name__ == "__main__":
    for code in [200, 404, 503]:
        print(code, classify_http_status(code))
    print(make_attempt_labels(3))
