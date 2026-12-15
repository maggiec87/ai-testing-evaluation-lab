"""Week 3 guided practice: strings, lists, dictionaries, and sets."""


def normalize_device_name(name):
    """Remove surrounding whitespace and normalize to lowercase."""
    return name.strip().lower()


def unique_status_codes(status_codes):
    """Return unique status codes in the order they first appear."""
    unique_codes = []
    for code in status_codes:
        if code not in unique_codes:
            unique_codes.append(code)
    return unique_codes


def count_status_categories(status_codes):
    """Count broad HTTP status categories in a list."""
    counts = {
        "success": 0,
        "client_error": 0,
        "server_error": 0,
        "other": 0,
    }

    for code in status_codes:
        if 200 <= code <= 299:
            counts["success"] += 1
        elif 400 <= code <= 499:
            counts["client_error"] += 1
        elif 500 <= code <= 599:
            counts["server_error"] += 1
        else:
            counts["other"] += 1

    return counts


if __name__ == "__main__":
    sample = [200, 200, 404, 503, 201]
    print(unique_status_codes(sample))
    print(count_status_categories(sample))
