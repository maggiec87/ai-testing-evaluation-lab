# 01 — Python Fundamentals

Goal: become comfortable reading, writing, running, and debugging small Python programs before moving into software testing and automation.

## Weekly sequence

| Week | Topics | Guided code and tests |
|---|---|---|
| 1 | Environment, variables, basic types, output | `week-01/learning_log.py` and `test_learning_log.py` |
| 2 | Conditions, Boolean logic, loops | `week-02/conditions.py` and `test_conditions.py` |
| 3 | Strings and collections | `week-03/collections_practice.py` and `test_collections_practice.py` |
| 4 | Functions, parameters, modules | `week-04/functions_practice.py` and `test_functions_practice.py` |
| 5 | Files, JSON, exceptions, HTTP basics | `week-05/json_utils.py` and `test_json_utils.py` |

Read the matching lesson on the [learning website](https://maggiec87.github.io/ai-testing-evaluation-lab/python/).

## Run the checks

From the repository root:

~~~bash
python -m pip install -r requirements.txt
python -m pytest
~~~

To run one week's tests, for example:

~~~bash
python -m pytest 01-python-fundamentals/week-01 -v
~~~

Change week-01 to week-02 through week-05 for the other weeks.

## Practice rules

1. Type the examples yourself.
2. Predict the output before running the code.
3. Change inputs and observe the result.
4. Complete the independent exercise in the matching course lesson.
5. Add tests for normal, invalid, and boundary cases.
6. Explain what your code and assertions verify.
7. Commit working code and a short learning note.

The included tests verify the guided examples. Your independent exercises should have additional tests written by you.
