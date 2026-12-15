# Week 1 — Python Setup and First Programs

**Time:** six sessions, about two hours each. **Prerequisite:** none.

## Outcomes
Check Python installation, run a script, explain variables and basic types, use print and f-strings, and run pytest.

## Study plan

| Session | Theory | Practice evidence |
|---|---|---|
| 1 | Python, interpreter, terminal, files | Record Python version |
| 2 | Variables and assignment | Create three variables |
| 3 | Strings, integers, floats, booleans | Print values and types |
| 4 | print, expressions, f-strings | Format a learning log |
| 5 | Run scripts and read errors | Modify and rerun a script |
| 6 | pytest and review | Pass the checkpoint |

## 1. Set up Python

Install Python 3.12 and VS Code. In the VS Code terminal or Windows PowerShell:

~~~powershell
python --version
python -m pip --version
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
~~~

On macOS/Linux, activate the environment with: source .venv/bin/activate.

A virtual environment isolates this project's packages from other Python projects. If Windows does not recognize python, try py --version and check that Python is on PATH.

## 2. Run a Python file

A Python script is a text file ending in .py. The interpreter executes its instructions. From the repository root:

~~~bash
python path/to/file.py
~~~

## 3. Variables and assignment

A variable is a name that refers to a value. The equals sign in an assignment stores a value; it does not mean mathematical equality.

~~~python
learner_name = "Maggie"
study_hours = 2
target_role = "AI Testing & Evaluation"
~~~

Use descriptive names in snake_case.

## 4. Four beginner data types

| Type | Meaning | Example |
|---|---|---|
| str | Text | "Router-A" |
| int | Whole number | 2 |
| float | Decimal number | 1.5 |
| bool | True/false | True |

~~~python
device_name = "Router-A"
port_count = 8
firmware_version = 1.2
is_online = True

print(type(device_name))
print(type(port_count))
print(type(firmware_version))
print(type(is_online))
~~~

Text needs quotation marks. "2" is a string; 2 is an integer.

## 5. Display and format values

~~~python
name = "Maggie"
hours = 2
print("Learner:", name)
print(f"{name} plans to study {hours} hours per day.")
~~~

An f-string inserts an expression inside braces.

## 6. Guided practice

Open [learning_log.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-01/learning_log.py) and run:

~~~bash
python 01-python-fundamentals/week-01/learning_log.py
~~~

Change the name, study hours, and target role. Run it again. Explain what build_learning_log() and format_learning_log() return.

## 7. Independent exercises

Create 01-python-fundamentals/week-01/my_first_program.py.

1. Create variables for a device model, Ethernet port count, firmware version, and online state.
2. Print each value and its type.
3. Add learning_goal and display it with an f-string.
4. Change one value and predict the output before running the script.
5. Remove a quotation mark intentionally, run the file, record the error, then fix it.

**Stretch:** calculate total study minutes for six days using variables and arithmetic.

## 8. Automated verification

~~~bash
python -m pytest 01-python-fundamentals/week-01 -v
python -m pytest
~~~

The guided tests verify that functions store and format values correctly. Read the assertions: a passing test proves only the behavior that the test checks.

## 9. Self-check

1. What is a variable?
2. What is the type of "8"? What is the type of 8?
3. What does print() do?
4. What is an f-string?
5. Why use a virtual environment?

<details><summary>Check your answers</summary>

1. A name that refers to a value.
2. "8" is str; 8 is int.
3. It displays values in the terminal.
4. A formatted string that evaluates expressions inside braces.
5. It isolates project dependencies.

</details>

<section class="python-quiz" data-week="1" data-pass-score="4" data-incomplete-message="Please answer all {total} questions. Answered: {answered}." data-fail-message="Not passed: {score}/{total}. You need {required} correct answers. Review and try again." data-next-url="../week-02/" data-next-label="Continue to Week 2" data-already-message="This checkpoint is already passed in this browser." data-complete-message="Passed: {score}/{total}. Week {week} checkpoint complete.">
<h3>Checkpoint quiz — automatic grading</h3>
<p>Answer all five questions. You need at least 4 correct answers to pass. Your pass status is saved in this browser only.</p>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>1. Which data type represents text in Python?</p>
<label class="quiz-option"><input type="radio" name="python-w1-en-q1" value="a"> int</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q1" value="b"> str</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q1" value="c"> bool</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>2. What is the type of the value 12?</p>
<label class="quiz-option"><input type="radio" name="python-w1-en-q2" value="a"> int</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q2" value="b"> str</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q2" value="c"> float</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>3. Which symbol assigns a value to a variable?</p>
<label class="quiz-option"><input type="radio" name="python-w1-en-q3" value="a"> =</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q3" value="b"> ==</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q3" value="c"> !=</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>4. Which syntax inserts a variable into a formatted string?</p>
<label class="quiz-option"><input type="radio" name="python-w1-en-q4" value="a"> f&quot;Hello {name}&quot;</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q4" value="b"> &quot;Hello&quot; + name</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q4" value="c"> print(name)</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>5. What is the main purpose of a virtual environment?</p>
<label class="quiz-option"><input type="radio" name="python-w1-en-q5" value="a"> To make Python run faster</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q5" value="b"> To isolate project dependencies</label>
<label class="quiz-option"><input type="radio" name="python-w1-en-q5" value="c"> To replace the Python interpreter</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<button type="button" class="quiz-check">Check answers</button>
<p class="quiz-feedback" aria-live="polite"></p>
</section>

## Week 1 completion gate

- [ ] Confirm Python 3.12 and pip are available.
- [ ] Activate the project virtual environment.
- [ ] Create and run a .py file from the terminal.
- [ ] Explain str, int, float, and bool.
- [ ] Use variables, arithmetic, print, and an f-string.
- [ ] Complete the independent exercise without copying the guided file.
- [ ] Run Week 1 tests and explain two assertions.

**Commit evidence:** your script, one error you encountered and fixed, and the test-run result.

## Official references
- [Python Tutorial — Introduction](https://docs.python.org/3/tutorial/introduction.html)
- [Python Tutorial — Interpreter](https://docs.python.org/3/tutorial/interpreter.html)
- [VS Code — Python Tutorial](https://code.visualstudio.com/docs/python/python-tutorial)
- [pytest — Get Started](https://docs.pytest.org/en/stable/getting-started.html)
