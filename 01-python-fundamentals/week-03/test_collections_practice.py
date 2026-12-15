from collections_practice import (
    count_status_categories,
    normalize_device_name,
    unique_status_codes,
)


def test_normalize_device_name():
    assert normalize_device_name("  Router-A  ") == "router-a"


def test_unique_status_codes_preserves_first_seen_order():
    assert unique_status_codes([200, 404, 200, 503, 404]) == [200, 404, 503]


def test_count_status_categories():
    result = count_status_categories([200, 201, 404, 503, 302])
    assert result == {
        "success": 2,
        "client_error": 1,
        "server_error": 1,
        "other": 1,
    }


def test_empty_status_list_returns_zero_counts():
    assert count_status_categories([]) == {
        "success": 0,
        "client_error": 0,
        "server_error": 0,
        "other": 0,
    }
