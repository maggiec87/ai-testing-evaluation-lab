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
