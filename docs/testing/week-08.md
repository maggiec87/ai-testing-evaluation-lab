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

<section class="course-quiz" data-week="8" data-stage="2" data-stage-weeks="6,7,8" data-pass-score="4" data-incomplete-message="Please answer all {total} questions. Answered: {answered}." data-fail-message="Not passed: {score}/{total}. You need {required} correct answers. Review and try again." data-already-message="This weekly checkpoint is already passed in this browser." data-complete-message="Passed: {score}/{total}. Week {week} complete." data-stage-complete-message="Stage completed: Software Testing Foundations"><h2>Weekly checkpoint — automatic grading</h2><p>Five multiple-choice questions. Score at least 4/5 to pass. Progress is saved in this browser.</p><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>1. Which bug report is most reproducible?</p><label class="quiz-option"><input type="radio" name="course-w8-en-q1" value="a"> One with environment, steps, expected and actual results</label><label class="quiz-option"><input type="radio" name="course-w8-en-q1" value="b"> One saying only 'it is broken'</label><label class="quiz-option"><input type="radio" name="course-w8-en-q1" value="c"> One containing only a screenshot without context</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>2. Severity describes what?</p><label class="quiz-option"><input type="radio" name="course-w8-en-q2" value="a"> The impact of a defect</label><label class="quiz-option"><input type="radio" name="course-w8-en-q2" value="b"> How soon a team plans to fix it</label><label class="quiz-option"><input type="radio" name="course-w8-en-q2" value="c"> The number of test cases</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>3. Priority primarily describes what?</p><label class="quiz-option"><input type="radio" name="course-w8-en-q3" value="a"> How urgently the defect should be addressed</label><label class="quiz-option"><input type="radio" name="course-w8-en-q3" value="b"> How many lines of code changed</label><label class="quiz-option"><input type="radio" name="course-w8-en-q3" value="c"> The test environment</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>4. Which SQL clause filters rows?</p><label class="quiz-option"><input type="radio" name="course-w8-en-q4" value="a"> WHERE</label><label class="quiz-option"><input type="radio" name="course-w8-en-q4" value="b"> ORDER BY</label><label class="quiz-option"><input type="radio" name="course-w8-en-q4" value="c"> GROUP BY</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>5. Which HTTP method is commonly used to retrieve a resource?</p><label class="quiz-option"><input type="radio" name="course-w8-en-q5" value="a"> GET</label><label class="quiz-option"><input type="radio" name="course-w8-en-q5" value="b"> DELETE</label><label class="quiz-option"><input type="radio" name="course-w8-en-q5" value="c"> PATCH</label><p class="quiz-result" aria-live="polite"></p></div><button type="button" class="quiz-check">Check answers</button><p class="quiz-feedback" aria-live="polite"></p></section>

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
