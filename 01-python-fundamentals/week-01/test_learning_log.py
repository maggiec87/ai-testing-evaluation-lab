from learning_log import build_learning_log, format_learning_log


def test_build_learning_log_stores_input_values():
    result = build_learning_log("Alex", 2, "QA Engineer")
    assert result == {
        "name": "Alex",
        "study_hours": 2,
        "target_role": "QA Engineer",
    }


def test_format_learning_log_contains_all_fields():
    log = build_learning_log("Alex", 2, "QA Engineer")
    output = format_learning_log(log)
    assert "Learner: Alex" in output
    assert "Study hours per day: 2" in output
    assert "Target role: QA Engineer" in output


def test_format_learning_log_handles_different_values():
    log = build_learning_log("Lin", 1, "Python Tester")
    output = format_learning_log(log)
    assert "Learner: Lin" in output
    assert "Study hours per day: 1" in output
