# Week 4 — Functions, Parameters, and Modules

**Time:** six sessions × about two hours. **Prerequisite:** Weeks 1–3.

## Outcomes
Write reusable functions, distinguish parameters from return values, use defaults, import modules, and test functions independently.

## Study plan

| Session | Theory | Practice evidence |
|---|---|---|
| 1 | Define and call functions | Status classifier |
| 2 | Parameters and return values | Normalize a device name |
| 3 | Local variables and scope | Trace a function call |
| 4 | Default and keyword arguments | Validate configurable input |
| 5 | Modules and imports | Split code into two files |
| 6 | Unit tests and review | Pass pytest suite |

## 1. Why functions matter

A function is a named, reusable block of code. A good function usually has one clear responsibility.

~~~python
def is_success_status(status_code):
    return 200 <= status_code <= 299

result = is_success_status(200)
print(result)
~~~

## 2. Parameters and return values

A parameter appears in the function definition. An argument is supplied in the function call. return sends a result back to the caller.

~~~python
def normalize_name(name):
    cleaned_name = name.strip()
    return cleaned_name

device_name = normalize_name("  Router-A  ")
print(device_name)
~~~

Prefer returning data when another part of the program needs to use it. print() displays information but does not provide a reusable result.

## 3. Scope

A variable created inside a function is normally local to that function. Keep data flow explicit through parameters and return values rather than relying on global variables.

## 4. Default and keyword arguments

~~~python
def is_valid_name(name, max_length=32):
    cleaned = name.strip()
    return 1 <= len(cleaned) <= max_length

print(is_valid_name("Router-A"))
print(is_valid_name("Router-A", max_length=16))
~~~

The default is used when the caller omits that argument.

## 5. Modules

A module is a Python file that can be imported by another file.

~~~text
my_project/
  name_utils.py
  main.py
~~~

name_utils.py:

~~~python
def normalize_name(name):
    return name.strip()
~~~

main.py:

~~~python
from name_utils import normalize_name
print(normalize_name("  Router-A  "))
~~~

## 6. Guided practice

Open [functions_practice.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-04/functions_practice.py) and run:

~~~bash
python 01-python-fundamentals/week-04/functions_practice.py
~~~

Inspect validate_device_name(). It returns a pair: a Boolean result and a reason. Test empty, valid, and maximum-length names.

## 7. Independent exercises

Create 01-python-fundamentals/week-04/my_functions.py.

1. Write is_success_status(code) for the 200–299 range.
2. Write normalize_device_name(name) to trim surrounding spaces.
3. Write validate_device_name(name, max_length=32).
4. Return both a validation result and a human-readable reason.
5. Move reusable functions into a module and import them in a main script.
6. Test minimum, maximum, and invalid inputs.

**Stretch:** reject names containing a slash. Keep the rule in a focused function and test it.

## 8. Automated verification

~~~bash
python -m pytest 01-python-fundamentals/week-04 -v
~~~

Read the parametrized inputs and expected results. Explain why each case belongs in the suite.

## 9. Self-check

1. Difference between parameter and argument?
2. What does return do?
3. Why is returning often more useful than printing?
4. What is a module?
5. What happens when a default argument is omitted?

<details><summary>Check your answers</summary>

1. Parameter is in the definition; argument is passed in a call.
2. It sends a result to the caller and ends the function call.
3. The caller can store, compare, transform, or test the result.
4. A Python file that can be imported.
5. Python uses the default value.

</details>

<section class="python-quiz" data-week="4" data-pass-score="4" data-incomplete-message="Please answer all {total} questions. Answered: {answered}." data-fail-message="Not passed: {score}/{total}. You need {required} correct answers. Review and try again." data-next-url="../week-05/" data-next-label="Continue to Week 5" data-already-message="This checkpoint is already passed in this browser." data-complete-message="Passed: {score}/{total}. Week {week} checkpoint complete.">
<h3>Checkpoint quiz — automatic grading</h3>
<p>Answer all five questions. You need at least 4 correct answers to pass. Your pass status is saved in this browser only.</p>
<div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>1. Where is a parameter written?</p>
<label class="quiz-option"><input type="radio" name="python-w4-en-q1" value="a"> In the function definition</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q1" value="b"> Only in the function output</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q1" value="c"> In a comment</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>2. What does return do?</p>
<label class="quiz-option"><input type="radio" name="python-w4-en-q2" value="a"> Displays text only</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q2" value="b"> Sends a result back to the caller</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q2" value="c"> Imports another file</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>3. Why is returning a value useful in tests?</p>
<label class="quiz-option"><input type="radio" name="python-w4-en-q3" value="a"> The result can be asserted and reused</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q3" value="b"> It always makes code faster</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q3" value="c"> It prevents all exceptions</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>4. What is a Python module?</p>
<label class="quiz-option"><input type="radio" name="python-w4-en-q4" value="a"> A Python file that can be imported</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q4" value="b"> A variable type</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q4" value="c"> A loop keyword</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>5. When is a default parameter value used?</p>
<label class="quiz-option"><input type="radio" name="python-w4-en-q5" value="a"> Whenever the function is imported</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q5" value="b"> When the caller omits that argument</label>
<label class="quiz-option"><input type="radio" name="python-w4-en-q5" value="c"> Only when the value is zero</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<button type="button" class="quiz-check">Check answers</button>
<p class="quiz-feedback" aria-live="polite"></p>
</section>

## Week 4 completion gate

- [ ] Define and call functions with parameters.
- [ ] Return values and distinguish them from printed output.
- [ ] Use a default parameter.
- [ ] Import a function from another module.
- [ ] Keep functions focused.
- [ ] Pass tests and explain a boundary test.

**Commit evidence:** a two-file mini-program, tests, and a note explaining how you divided responsibilities.

## Official references
- [Python — Defining Functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)
- [Python — Modules](https://docs.python.org/3/tutorial/modules.html)
- [pytest — Assertions](https://docs.pytest.org/en/stable/how-to/assert.html)
