"""Week 4 guided practice: small, reusable, testable functions."""


def is_success_status(status_code):
    """Return True when the status code is in the HTTP 2xx range."""
    return 200 <= status_code <= 299


def normalize_device_name(name):
    """Trim surrounding spaces without changing letter case."""
    return name.strip()


def validate_device_name(name, max_length=32):
    """Return (is_valid, reason) for a 1-to-max_length device name."""
    cleaned = normalize_device_name(name)

    if len(cleaned) == 0:
        return False, "Name is required."
    if len(cleaned) > max_length:
        return False, f"Name must be {max_length} characters or fewer."
    return True, "Name is valid."


if __name__ == "__main__":
    for candidate in ["Router-A", "", "X" * 33]:
        print(candidate, validate_device_name(candidate))
