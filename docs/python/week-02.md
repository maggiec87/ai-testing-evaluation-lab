# Week 2 — Conditions and Loops

## Learning goals

- Make a program choose different actions with if/elif/else.
- Compare values using comparison operators.
- Repeat work with for and while loops.
- Validate user input without crashing.

## 1. Conditions

A condition is an expression that evaluates to True or False.

```python
temperature = 28

if temperature >= 30:
    print("Hot")
elif temperature >= 20:
    print("Comfortable")
else:
    print("Cool")
```

Python uses indentation to define the code inside each branch. Keep indentation consistent.

Common comparison operators: ==, !=, >, <, >=, <=. Use == to compare values; a single = assigns a value.

## 2. Boolean logic

Use and, or, and not to combine conditions.

```python
username = "tester"
password_is_valid = True

if username != "" and password_is_valid:
    print("Login accepted")
else:
    print("Login rejected")
```

## 3. for loops

Use a for loop to process each item in a sequence.

```python
statuses = [200, 404, 500]

for status in statuses:
    print("HTTP status:", status)
```

## 4. while loops

Use while when repetition continues as long as a condition is true.

```python
attempts = 0

while attempts < 3:
    print("Attempt:", attempts + 1)
    attempts += 1
```

Make sure the condition can eventually become false. Otherwise, the loop may never stop.

## Practice

1. Ask the user to enter an integer. Print whether it is positive, negative, or zero.
2. Print all numbers from 1 to 10 using a for loop.
3. Loop through a list of HTTP status codes and classify 2xx, 4xx, and 5xx responses.
4. Simulate three login attempts with a counter.
5. Add tests for zero, a positive number, and a negative number to your own solution.

## Completion gate

You can explain the difference between assignment and comparison, predict which branch runs, and write a loop that terminates correctly.

## Reference

[Python Tutorial — More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html)
