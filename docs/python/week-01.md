# Week 1 — Python Setup and First Programs

## Learning goals

By the end of this week, you should be able to:

- Confirm that Python runs on your computer.
- Understand variables and basic data types.
- Use `print()` and simple expressions.
- Run a Python file from the terminal.

## 1. Check your Python installation

Open the VS Code terminal or Windows PowerShell and run:

```bash
python --version
```

The target version for this learning project is Python 3.12.

## 2. Understand a variable

A variable gives a value a name so that the program can use it later.

```python
learner_name = "Maggie"
study_hours_per_day = 2
target_role = "AI Testing & Evaluation"
```

In this example:

- `learner_name` stores text (a string).
- `study_hours_per_day` stores a whole number (an integer).
- `target_role` also stores text (a string).

## 3. Display values

The `print()` function displays information in the terminal.

```python
learner_name = "Maggie"
study_hours_per_day = 2

print("Learner:", learner_name)
print("Study hours:", study_hours_per_day)
```

Try changing the values and running the program again.

## 4. Run the repository exercise

The starter exercise is in [hello.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-01/hello.py).

From the repository root, run:

```bash
python 01-python-fundamentals/week-01/hello.py
```

Expected output:

```text
Learning log
Learner: Maggie
Study hours per day: 2
Target role: AI Testing & Evaluation
```

## 5. Run the first automated test

Install the project dependencies:

```bash
python -m pip install -r requirements.txt
```

Then run:

```bash
python -m pytest
```

The test checks that the script runs and prints the expected learning-log content.

## Practice tasks

1. Change the learner name to your preferred display name.
2. Change the daily study hours to a different number.
3. Add a variable named `learning_goal` and print it.
4. Identify which variables contain strings and which contain integers.
5. Explain what would happen if the quotation marks around a text value were removed.

## Completion checklist

- [ ] I can check my Python version.
- [ ] I can run a Python file from the terminal.
- [ ] I can explain what a variable is.
- [ ] I can distinguish a string from an integer.
- [ ] I can run the starter pytest test.
