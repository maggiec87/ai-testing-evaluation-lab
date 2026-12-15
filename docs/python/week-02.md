# Week 2 — Conditions, Boolean Logic, and Loops

**Time:** six sessions × about two hours. **Prerequisite:** Week 1.

## Outcomes
Write conditional branches, combine Boolean expressions, repeat operations with loops, and test boundary conditions.

## Study plan

| Session | Theory | Practice evidence |
|---|---|---|
| 1 | Comparisons and Boolean values | Predict True/False |
| 2 | if / elif / else | Classify numbers |
| 3 | and / or / not | Validate two conditions |
| 4 | for and range | Process status codes |
| 5 | while and counters | Simulate limited retries |
| 6 | Boundaries and review | Pass pytest suite |

## 1. Comparisons

Comparison operators are ==, !=, >, <, >=, and <=. They return True or False.

~~~python
http_status = 200
print(http_status == 200)
print(http_status >= 400)
~~~

Do not confuse = (assignment) with == (comparison).

## 2. Decisions with if / elif / else

~~~python
temperature = 28
if temperature >= 30:
    result = "hot"
elif temperature >= 20:
    result = "comfortable"
else:
    result = "cool"
print(result)
~~~

Python uses indentation to define each block. The first true condition is selected.

## 3. Boolean logic

- and: both conditions must be true.
- or: at least one condition must be true.
- not: reverses a Boolean value.

~~~python
name = "Router-A"
is_authenticated = True
can_save = name != "" and is_authenticated
print(can_save)
~~~

## 4. for loops

A for loop processes each item in a sequence.

~~~python
status_codes = [200, 404, 503]
for code in status_codes:
    print(code)
~~~

range(1, 4) produces 1, 2, and 3. The stop value is excluded.

## 5. while loops

A while loop continues while its condition is true.

~~~python
attempt = 1
while attempt <= 3:
    print(f"Attempt {attempt}")
    attempt += 1
~~~

Update the state used by the condition. Otherwise, the loop may never stop.

## 6. Guided practice

Open [conditions.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-02/conditions.py) and run:

~~~bash
python 01-python-fundamentals/week-02/conditions.py
~~~

Trace classify_http_status() for 200, 404, 503, and 302. Explain why make_attempt_labels(3) creates three labels.

## 7. Independent exercises

Create 01-python-fundamentals/week-02/my_conditions.py.

1. Return positive, negative, or zero for a number.
2. Classify HTTP status codes: success (200–299), client error (400–499), server error (500–599), or other.
3. Loop through a list and print each code with its category.
4. Simulate three login attempts and stop after the third.
5. Test values just below, at, and just above each important boundary.

**Stretch:** count successful responses without using count().

## 8. Automated verification

~~~bash
python -m pytest 01-python-fundamentals/week-02 -v
~~~

The tests use parametrization to check many inputs. Study boundaries 199/200/299/300, 399/400/499/500/599/600.

## 9. Self-check

1. Difference between = and ==?
2. When does else run?
3. What does and require?
4. Why can a while loop become infinite?
5. Does range(1, 4) include 4?

<details><summary>Check your answers</summary>

1. Assignment vs comparison.
2. When preceding conditions are false.
3. Both expressions must be true.
4. The condition never becomes false, often because state is not updated.
5. No; it produces 1, 2, 3.

</details>

<section class="python-quiz" data-week="2" data-pass-score="4" data-incomplete-message="Please answer all {total} questions. Answered: {answered}." data-fail-message="Not passed: {score}/{total}. You need {required} correct answers. Review and try again." data-next-url="../week-03/" data-next-label="Continue to Week 3" data-already-message="This checkpoint is already passed in this browser." data-complete-message="Passed: {score}/{total}. Week {week} checkpoint complete.">
<h3>Checkpoint quiz — automatic grading</h3>
<p>Answer all five questions. You need at least 4 correct answers to pass. Your pass status is saved in this browser only.</p>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>1. Which operator checks whether two values are equal?</p>
<label class="quiz-option"><input type="radio" name="python-w2-en-q1" value="a"> =</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q1" value="b"> ==</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q1" value="c"> and</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>2. What must be true for an and expression to be true?</p>
<label class="quiz-option"><input type="radio" name="python-w2-en-q2" value="a"> At least one condition</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q2" value="b"> Both conditions</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q2" value="c"> Neither condition</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>3. What values are produced by range(1, 4)?</p>
<label class="quiz-option"><input type="radio" name="python-w2-en-q3" value="a"> 1, 2, 3, 4</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q3" value="b"> 1, 2, 3</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q3" value="c"> 0, 1, 2, 3</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>4. When can a while loop become infinite?</p>
<label class="quiz-option"><input type="radio" name="python-w2-en-q4" value="a"> When its condition never becomes false</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q4" value="b"> When it uses a list</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q4" value="c"> When it prints a value</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>5. How is HTTP status 404 classified in this course?</p>
<label class="quiz-option"><input type="radio" name="python-w2-en-q5" value="a"> Success</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q5" value="b"> Client error</label>
<label class="quiz-option"><input type="radio" name="python-w2-en-q5" value="c"> Server error</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<button type="button" class="quiz-check">Check answers</button>
<p class="quiz-feedback" aria-live="polite"></p>
</section>

## Week 2 completion gate

- [ ] Use comparison and Boolean operators.
- [ ] Write if/elif/else decisions.
- [ ] Write for and terminating while loops.
- [ ] Classify HTTP status codes by range.
- [ ] Explain and test boundary values.
- [ ] Pass Week 2 tests and explain two parametrized cases.

**Commit evidence:** your script, tests, and a note explaining one boundary bug you prevented.

## Official references
- [Python — More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html)
- [Python — range()](https://docs.python.org/3/library/functions.html#func-range)
- [pytest — Parametrizing Tests](https://docs.pytest.org/en/stable/how-to/parametrize.html)
