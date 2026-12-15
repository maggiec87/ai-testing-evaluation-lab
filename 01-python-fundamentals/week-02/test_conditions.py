import pytest

from conditions import classify_http_status, classify_number, make_attempt_labels


@pytest.mark.parametrize(
    ("value", "expected"),
    [(8, "positive"), (-3, "negative"), (0, "zero")],
)
def test_classify_number(value, expected):
    assert classify_number(value) == expected


@pytest.mark.parametrize(
    ("code", "expected"),
    [
        (199, "other"),
        (200, "success"),
        (299, "success"),
        (300, "other"),
        (399, "other"),
        (400, "client_error"),
        (499, "client_error"),
        (500, "server_error"),
        (599, "server_error"),
        (600, "other"),
    ],
)
def test_classify_http_status_boundaries(code, expected):
    assert classify_http_status(code) == expected


def test_make_attempt_labels():
    assert make_attempt_labels(3) == ["Attempt 1", "Attempt 2", "Attempt 3"]


def test_make_attempt_labels_with_zero_attempts():
    assert make_attempt_labels(0) == []
