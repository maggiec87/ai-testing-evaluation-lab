# Week 7 — Test Design Techniques and Test Case Writing

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Week 6 and earlier modules.**

## Learning objectives

Turn requirements into efficient test conditions and test cases using equivalence partitioning, boundary values, decision tables, and state transitions.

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

1. **Test basis and test condition** — A test basis is the information used to derive tests. A test condition is a testable aspect of that basis.
2. **Test case structure** — Include ID, objective, preconditions, data, steps, expected result, priority, and traceability to a requirement.
3. **Equivalence partitioning** — Divide inputs into groups expected to behave similarly; select representative values from valid and invalid partitions.
4. **Boundary value analysis** — Test edges of ranges because defects often occur at limits. For an inclusive 1–32 character field, examine 0, 1, 2, 31, 32, and 33.
5. **Decision tables** — Represent combinations of conditions and resulting actions; useful for permissions, feature flags, and configuration dependencies.
6. **State transition testing** — Model states, events, guards, and outcomes for workflows such as rebooting, pairing, or firmware updates.

## Guided hands-on lab

Design tests for a device-name field: required, 1–32 characters, trim outer spaces, reject unsupported characters, and show save confirmation. Then model a firmware update state flow.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Identify valid and invalid equivalence partitions for the name field.
2. Create boundary tests around minimum and maximum lengths.
3. Build a decision table for admin/user permissions and configuration actions.
4. Draw a state transition model for firmware update: idle, downloading, verifying, installing, rebooting, success, failure.

## Validation and self-check

Review each test for one clear objective, reproducible data, unambiguous expected results, and requirement traceability. Coverage check: positive, negative, boundary, combination, and state-transition cases.

## Weekly deliverable

At least 20 test cases in CSV or Markdown, a decision table, and one state-transition diagram.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [ISTQB CTFL syllabus](https://istqb.org/certifications/certified-tester-foundation-level/)
- [ISTQB Glossary](https://glossary.istqb.org/)

<section class="course-quiz" data-week="7" data-stage="2" data-stage-weeks="6,7,8" data-pass-score="4" data-incomplete-message="Please answer all {total} questions. Answered: {answered}." data-fail-message="Not passed: {score}/{total}. You need {required} correct answers. Review and try again." data-already-message="This weekly checkpoint is already passed in this browser." data-complete-message="Passed: {score}/{total}. Week {week} complete." data-stage-complete-message="Stage completed: Software Testing Foundations"><h2>Weekly checkpoint — automatic grading</h2><p>Five multiple-choice questions. Score at least 4/5 to pass. Progress is saved in this browser.</p><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>1. What does equivalence partitioning do?</p><label class="quiz-option"><input type="radio" name="course-w7-en-q1" value="a"> Groups inputs expected to behave similarly</label><label class="quiz-option"><input type="radio" name="course-w7-en-q1" value="b"> Tests every possible input</label><label class="quiz-option"><input type="radio" name="course-w7-en-q1" value="c"> Checks only visual layout</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>2. For an accepted range 10–20, which is a boundary value?</p><label class="quiz-option"><input type="radio" name="course-w7-en-q2" value="a"> 9, 10, 20, and 21</label><label class="quiz-option"><input type="radio" name="course-w7-en-q2" value="b"> 1, 5, 15, and 30</label><label class="quiz-option"><input type="radio" name="course-w7-en-q2" value="c"> Only 15</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>3. When is a decision table useful?</p><label class="quiz-option"><input type="radio" name="course-w7-en-q3" value="a"> When outcomes depend on combinations of conditions</label><label class="quiz-option"><input type="radio" name="course-w7-en-q3" value="b"> When testing a color palette</label><label class="quiz-option"><input type="radio" name="course-w7-en-q3" value="c"> When measuring response time only</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>4. What is a negative test?</p><label class="quiz-option"><input type="radio" name="course-w7-en-q4" value="a"> A test using invalid or unexpected input</label><label class="quiz-option"><input type="radio" name="course-w7-en-q4" value="b"> A test with no assertion</label><label class="quiz-option"><input type="radio" name="course-w7-en-q4" value="c"> A test that always passes</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>5. Why include boundary tests?</p><label class="quiz-option"><input type="radio" name="course-w7-en-q5" value="a"> Defects often occur at limits and transitions</label><label class="quiz-option"><input type="radio" name="course-w7-en-q5" value="b"> They replace all other test types</label><label class="quiz-option"><input type="radio" name="course-w7-en-q5" value="c"> They guarantee zero defects</label><p class="quiz-result" aria-live="polite"></p></div><button type="button" class="quiz-check">Check answers</button><p class="quiz-feedback" aria-live="polite"></p></section>

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-07" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
