"""Week 5 guided practice: JSON files and safe input conversion."""

import json
from pathlib import Path


def save_json(file_path, data):
    """Save Python data as readable UTF-8 JSON."""
    path = Path(file_path)
    path.write_text(json.dumps(data, indent=2), encoding="utf-8")


def load_json(file_path):
    """Load JSON from a UTF-8 file and return Python data."""
    path = Path(file_path)
    return json.loads(path.read_text(encoding="utf-8"))


def to_int_or_none(raw_value):
    """Convert a value to int; return None when conversion is invalid."""
    try:
        return int(raw_value)
    except (TypeError, ValueError):
        return None


def get_response_status(response_data):
    """Read the status_code field from an API-like dictionary."""
    return response_data["status_code"]


if __name__ == "__main__":
    sample = {"status_code": 200, "success": True}
    save_json("sample_response.json", sample)
    print(load_json("sample_response.json"))
    print(to_int_or_none("not-a-number"))
