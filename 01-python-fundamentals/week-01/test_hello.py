from pathlib import Path
import runpy


def test_hello_script_runs_and_prints_learning_log(capsys):
    script_path = Path(__file__).with_name("hello.py")

    runpy.run_path(str(script_path))

    output = capsys.readouterr().out
    assert "Learning log" in output
    assert "AI Testing & Evaluation" in output
