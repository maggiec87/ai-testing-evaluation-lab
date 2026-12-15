# Week 4 — Functions and Modules

## Learning goals

- Define and call a function.
- Pass information through parameters.
- Return a result from a function.
- Split repeated logic into reusable functions.
- Import code from a module.

## 1. Why functions matter

A function gives a named block of code one clear responsibility. Functions make programs easier to test, reuse, and understand.

```python
def is_success_status(status_code):
    return 200 <= status_code < 300

print(is_success_status(200))
print(is_success_status(404))
```

## 2. Parameters and return values

Parameters are inputs to a function. A return value is the result sent back to the caller.

```python
def normalize_device_name(name):
    return name.strip()

cleaned = normalize_device_name("  Router-A  ")
print(cleaned)
```

Prefer returning a value when the caller needs to use or test the result. Printing is mainly for displaying information.

## 3. Default parameters

A parameter can have a default value.

```python
def is_valid_name(name, max_length=32):
    cleaned = name.strip()
    return 1 <= len(cleaned) <= max_length

print(is_valid_name("Router-A"))
```

## 4. Modules

A Python file can be imported as a module. Put reusable functions in one file and call them from another.

Example structure:

```text
project/
  name_utils.py
  main.py
```

name_utils.py:

```python
def normalize_name(name):
    return name.strip()
```

main.py:

```python
from name_utils import normalize_name

print(normalize_name("  Router-A  "))
```

## Practice

1. Write a function that returns True for HTTP success status codes (200–299).
2. Write a function that normalizes a device name.
3. Write a function that validates a name length from 1 to 32 characters.
4. Put the functions in a module and import them into a separate script.
5. Write down at least three input cases for each function.

## Completion gate

You can explain parameters, return values, and imports. You can divide a small script into functions with clear responsibilities.

## Reference

[Python Tutorial — Defining Functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)
