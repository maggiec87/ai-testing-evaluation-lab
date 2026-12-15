# Python Fundamentals

This five-week beginner course assumes no programming experience. It prepares you for software testing, API automation, and later AI evaluation work.

## Five-week sequence

| Week | Core topics | Practice outcome |
|---|---|---|
| 1 | Environment, variables, basic types, output | Run a script and explain variables |
| 2 | Conditions, Boolean logic, loops | Build decision and repetition logic |
| 3 | Strings, lists, dictionaries, sets | Process API-like data |
| 4 | Functions, parameters, modules | Build reusable, testable functions |
| 5 | Files, JSON, exceptions, HTTP | Read structured data and understand API responses |

## Lessons

1. [Week 1 — Setup and first programs](week-01.md)
2. [Week 2 — Conditions and loops](week-02.md)
3. [Week 3 — Strings and collections](week-03.md)
4. [Week 4 — Functions and modules](week-04.md)
5. [Week 5 — Files, JSON, exceptions, and HTTP](week-05.md)

Every weekly lesson includes a six-session study plan, theory, guided code, independent exercises, self-check questions, a completion gate, and official references.

## Run the practice tests

From the repository root, install the dependencies and run all tests:

~~~bash
python -m pip install -r requirements.txt
python -m pytest
~~~

To test one week only:

~~~bash
python -m pytest 01-python-fundamentals/week-01 -v
~~~

Replace week-01 with week-02 through week-05 to run another week's checks. The test files demonstrate assertions, parametrization, temporary files, and error handling.

## Independent practice rules

1. Type the examples yourself.
2. Predict the output before running the code.
3. Change the inputs and observe the behavior.
4. Complete the independent task in each weekly lesson.
5. Add tests for normal, invalid, and boundary inputs.
6. Explain the code and the assertions in your own words.
7. Commit your code and a short learning note.

## Python completion project

Before starting software testing foundations, build a small command-line program that:

- Reads a list of device names or HTTP status codes.
- Cleans and validates input.
- Uses functions to separate responsibilities.
- Reads or writes a JSON file.
- Handles at least one invalid input safely.
- Includes pytest tests for its important behavior.

You should be able to explain every line you wrote and why each test exists.

## Core reference

[Official Python Tutorial](https://docs.python.org/3/tutorial/)
