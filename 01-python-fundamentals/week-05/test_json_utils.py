import json

import pytest

from json_utils import get_response_status, load_json, save_json, to_int_or_none


def test_save_and_load_json_round_trip(tmp_path):
    file_path = tmp_path / "response.json"
    original = {"status_code": 200, "success": True, "items": [1, 2]}
    save_json(file_path, original)
    assert load_json(file_path) == original


def test_load_json_raises_for_missing_file(tmp_path):
    with pytest.raises(FileNotFoundError):
        load_json(tmp_path / "missing.json")


def test_load_json_raises_for_invalid_json(tmp_path):
    file_path = tmp_path / "invalid.json"
    file_path.write_text("{not valid json", encoding="utf-8")
    with pytest.raises(json.JSONDecodeError):
        load_json(file_path)


@pytest.mark.parametrize(
    ("raw_value", "expected"),
    [("42", 42), ("0", 0), ("-3", -3), ("bad", None), (None, None)],
)
def test_to_int_or_none(raw_value, expected):
    assert to_int_or_none(raw_value) == expected


def test_get_response_status():
    assert get_response_status({"status_code": 201}) == 201


def test_get_response_status_raises_when_field_is_missing():
    with pytest.raises(KeyError):
        get_response_status({"success": True})
