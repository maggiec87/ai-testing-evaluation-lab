# Week 8 — Defect Reporting, Exploratory Testing, SQL and API Concepts

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Week 7 and earlier modules.**

## Learning objectives

Report actionable defects, distinguish severity from priority, conduct time-boxed exploratory testing, and understand basic SQL and API vocabulary.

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

1. **Defect lifecycle** — A defect moves through states such as new, triaged, assigned, fixed, retested, and closed; actual workflows vary by team.
2. **Severity vs priority** — Severity describes impact; priority describes urgency/order of fixing. A cosmetic issue can be high priority before a major launch.
3. **Good bug report** — Use a concise title, environment/build, preconditions, exact steps, expected/actual results, reproducibility, and screenshots/logs.
4. **Exploratory testing** — Simultaneously learn, design, and execute tests. Use a charter, time box, notes, and debrief rather than random clicking.
5. **SQL essentials** — Understand tables, rows, columns, primary keys, SELECT, WHERE, ORDER BY, COUNT, and simple JOINs.
6. **API essentials** — An API exposes operations; HTTP requests carry method, URL, headers, and optional body; responses include status, headers, and body.

## Guided hands-on lab

Use a sample configuration application. Execute a 30-minute exploratory charter, then write two bug reports. Use SQLite or an online SQL sandbox to query a small device inventory table.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Write one high-severity and one low-severity defect; justify their priorities separately.
2. Run an exploratory session for saving a network configuration and record observations.
3. Write SELECT queries with WHERE, ORDER BY, COUNT, and a simple JOIN.
4. Label the parts of a sample GET and POST HTTP exchange.

## Validation and self-check

A reviewer must reproduce each defect from the report without asking for missing steps. SQL queries must return the expected rows on a supplied sample dataset. Explain the difference between API status and business success.

## Weekly deliverable

Two complete bug reports, one exploratory test charter and debrief, and a SQL query file with at least 8 queries.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [SQLite Tutorial](https://www.sqlitetutorial.net/)
- [MDN: An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [Postman Learning Center](https://learning.postman.com/)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-08" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
