# Week 11 — Browser Automation with Playwright for Python

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Week 10 and earlier modules.**

## Learning objectives

Automate reliable browser journeys using locators, assertions, navigation, forms, waits, screenshots, and trace inspection.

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

1. **Browser automation model** — A browser launches a context and page. Contexts isolate cookies, storage, and sessions.
2. **Locators** — Prefer role, label, text, and test-id locators over brittle CSS/XPath selectors.
3. **Auto-waiting and assertions** — Playwright waits for actionability and provides retrying assertions; avoid fixed sleeps unless there is a specific reason.
4. **User journeys** — Model workflows as a user would: navigate, authenticate, change settings, save, and verify visible results.
5. **Test isolation** — Use fresh contexts and deterministic data; clean up created records when appropriate.
6. **Debugging** — Capture screenshots, video, and traces; inspect failed actions and network events.

## Guided hands-on lab

Automate a safe public demo application or local test page. Cover navigation, form validation, successful submission, and a negative scenario.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Install Playwright and browser binaries in a virtual environment.
2. Write a smoke test that checks page title and a primary navigation element.
3. Automate a form using accessible locators and verify inline validation.
4. Capture a screenshot on failure and inspect a Playwright trace.

## Validation and self-check

Run tests headlessly and headed. Tests should not rely on arbitrary sleeps, should use resilient locators, and should produce actionable failure artifacts.

## Weekly deliverable

A Playwright smoke-test suite with at least 4 user journeys, screenshots or traces, and setup instructions.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [Playwright Python Introduction](https://playwright.dev/python/docs/intro)
- [Playwright Locators](https://playwright.dev/python/docs/locators)
- [Playwright Assertions](https://playwright.dev/python/docs/test-assertions)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-11" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
