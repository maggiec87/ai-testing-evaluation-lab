# Week 12 — Maintainable Automation, Page Objects and GitHub Actions CI

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Week 11 and earlier modules.**

## Learning objectives

Structure tests for reuse, manage test data and configuration, run checks in CI, and interpret automated pipeline results.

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

1. **Test architecture** — Separate test intent, page/API helpers, test data, configuration, and reporting.
2. **Page Object Model** — Encapsulate page locators and user actions; keep assertions and business intent visible in tests.
3. **Configuration and secrets** — Use environment variables and CI secrets; never commit credentials or production tokens.
4. **Test selection** — Separate smoke, regression, integration, and slow tests with markers or naming conventions.
5. **Continuous integration** — A workflow checks out code, sets up Python, installs dependencies, runs tests, and uploads useful artifacts.
6. **Flaky tests** — Track intermittent failures, isolate timing/data/environment causes, and fix root causes rather than blindly retrying.

## Guided hands-on lab

Create a GitHub Actions workflow that installs dependencies and runs pytest on pushes and pull requests. Add a small browser or API test group and publish failure artifacts where practical.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Refactor repeated browser actions into a page object or helper module.
2. Move base URLs and credentials into environment variables.
3. Add test markers for smoke and regression tests.
4. Introduce one deliberate failing test and confirm CI blocks the check.

## Validation and self-check

A clean checkout must reproduce the test run. CI must fail on a failed test, avoid exposing secrets, and show the test command and result in logs.

## Weekly deliverable

A repository with structured tests, CI workflow, README badge or run link, and a short reliability note.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [GitHub Actions Python](https://docs.github.com/en/actions/automating-builds-and-tests/building-and-testing-python)
- [Playwright Best Practices](https://playwright.dev/python/docs/best-practices)
- [pytest Configuration](https://docs.pytest.org/en/stable/reference/customize.html)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-12" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
