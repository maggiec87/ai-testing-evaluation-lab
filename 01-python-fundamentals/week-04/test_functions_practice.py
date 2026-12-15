import pytest

from functions_practice import (
    is_success_status,
    normalize_device_name,
    validate_device_name,
)


@pytest.mark.parametrize("code", [200, 201, 204, 299])
def test_success_status_codes(code):
    assert is_success_status(code) is True


@pytest.mark.parametrize("code", [199, 300, 404, 500])
def test_non_success_status_codes(code):
    assert is_success_status(code) is False


def test_normalize_device_name():
    assert normalize_device_name("  Router-A  ") == "Router-A"


@pytest.mark.parametrize(
    ("name", "expected"),
    [
        ("Router-A", (True, "Name is valid.")),
        ("", (False, "Name is required.")),
        ("   ", (False, "Name is required.")),
        ("X" * 32, (True, "Name is valid.")),
        ("X" * 33, (False, "Name must be 32 characters or fewer.")),
    ],
)
def test_validate_device_name(name, expected):
    assert validate_device_name(name) == expected
