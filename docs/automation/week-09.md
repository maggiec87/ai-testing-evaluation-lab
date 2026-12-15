# Week 9 — pytest Foundations: Assertions, Fixtures and Parametrization

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Week 8 and earlier modules.**

## Learning objectives

Create a maintainable Python test suite using pytest discovery, assertions, fixtures, parametrization, setup/teardown, and readable failure output.

## Six-day study plan

| Session | Focus | Evidence |
|---|---|---|
| Day 1 | Study the core concepts and build a glossary. | Concept notes |
| Day 2 | Read and manually trace the guided examples. | Worked-example notes |
| Day 3 | Complete the guided lab and save evidence. | Lab code or screenshots |
| Day 4 | Complete independent exercise A. | Exercise A |
| Day 5 | Complete independent exercise B and add edge cases. | Exercise B and edge cases |
| Day 6 | Run checks, review failures, and package the deliverable. | Test results and weekly review |

## Core concepts

1. **Test discovery** — pytest discovers files named test_*.py or *_test.py and functions named test_* by default.
2. **Assertions** — Use assert to express expected behavior. Prefer checking observable outcomes over internal implementation details.
3. **Fixtures** — Fixtures provide reusable setup and data; scope controls how often they are created and destroyed.
4. **Parametrization** — Run the same test logic against multiple input/output pairs to cover partitions and boundaries.
5. **Isolation** — Tests should not depend on execution order or shared mutable state. Use temporary paths and deterministic data.
6. **Failure diagnosis** — Read the assertion diff, traceback, failing test name, and captured output; reproduce before changing code.

## Guided hands-on lab

Build a test suite for helper functions that validate device names and classify HTTP status codes. Add fixtures for sample records and parametrized valid/invalid cases.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Create at least 10 tests covering normal, invalid, and boundary inputs.
2. Use one fixture to provide test data and one parametrized test.
3. Add a test that uses tmp_path to write and read a temporary file.
4. Intentionally break an expected value, inspect the failure, then restore it.

## Validation and self-check

Run `python -m pytest -v`. All tests must pass independently and in a full-suite run. Add one negative test and explain why it would catch a regression.

## Weekly deliverable

A small pytest project with tests, fixtures, parametrized cases, and a README showing how to run it.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [pytest Getting Started](https://docs.pytest.org/en/stable/getting-started.html)
- [pytest Fixtures](https://docs.pytest.org/en/stable/how-to/fixtures.html)
- [pytest Parametrize](https://docs.pytest.org/en/stable/how-to/parametrize.html)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-09" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
