# Week 6 — Testing Fundamentals, QA, SDLC and STLC

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Python Weeks 1–5.**

## Learning objectives

Explain why testing is needed, distinguish QA from testing and debugging, and describe how testing fits into software delivery.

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

1. **Quality vocabulary** — Quality is the degree to which a product meets stated and implied needs. QA is process-oriented prevention; testing is product-oriented evaluation; debugging locates and fixes causes.
2. **SDLC and STLC** — Map requirements, design, implementation, testing, release, and maintenance. Testing activities include planning, analysis, design, implementation, execution, and completion.
3. **Test levels** — Unit/component, integration, system, and acceptance testing answer different questions and run at different scopes.
4. **Test types** — Functional testing checks behavior; non-functional testing examines qualities such as performance, usability, compatibility, reliability, and security.
5. **Static vs dynamic testing** — Reviews and static analysis examine work products without running the software; dynamic testing executes the software.
6. **Risk-based testing** — Prioritize by likelihood and impact. Critical user journeys, security-sensitive behavior, and high-change areas deserve stronger coverage.

## Guided hands-on lab

Create a one-page test strategy for a fictional router web interface. Identify users, key features, test scope, exclusions, environments, risks, entry/exit criteria, and evidence to retain.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Draw a simple SDLC flow and mark where testing activities occur.
2. Classify 15 sample checks as functional/non-functional and static/dynamic.
3. Create a risk table with probability, impact, mitigation, and test priority.
4. Write a short test strategy for login, Wi-Fi configuration, and firmware upgrade.

## Validation and self-check

No code framework is required this week. Peer-review the strategy against a checklist: scope, risks, test levels, test types, environment, data, entry/exit criteria, and reporting are all present. Explain one high-risk scenario and its evidence.

## Weekly deliverable

A test strategy (1–2 pages), risk register with at least 8 risks, and a test-level/type classification sheet.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [ISTQB CTFL syllabus](https://istqb.org/certifications/certified-tester-foundation-level/)
- [ISTQB Glossary](https://glossary.istqb.org/)
- [Google Engineering Practices: Code Review](https://google.github.io/eng-practices/review/)

<section class="course-quiz" data-week="6" data-stage="2" data-stage-weeks="6,7,8" data-pass-score="4" data-incomplete-message="Please answer all {total} questions. Answered: {answered}." data-fail-message="Not passed: {score}/{total}. You need {required} correct answers. Review and try again." data-already-message="This weekly checkpoint is already passed in this browser." data-complete-message="Passed: {score}/{total}. Week {week} complete." data-stage-complete-message="Stage completed: Software Testing Foundations"><h2>Weekly checkpoint — automatic grading</h2><p>Five multiple-choice questions. Score at least 4/5 to pass. Progress is saved in this browser.</p><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>1. Which activity is primarily quality assurance?</p><label class="quiz-option"><input type="radio" name="course-w6-en-q1" value="a"> Preventing process defects through standards and reviews</label><label class="quiz-option"><input type="radio" name="course-w6-en-q1" value="b"> Executing a test and recording a failure</label><label class="quiz-option"><input type="radio" name="course-w6-en-q1" value="c"> Changing code to fix a defect</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>2. What is the main purpose of risk-based testing?</p><label class="quiz-option"><input type="radio" name="course-w6-en-q2" value="a"> Spend more effort where likelihood and impact are higher</label><label class="quiz-option"><input type="radio" name="course-w6-en-q2" value="b"> Run every test with equal priority</label><label class="quiz-option"><input type="radio" name="course-w6-en-q2" value="c"> Test only features that changed</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>3. Which is a test level?</p><label class="quiz-option"><input type="radio" name="course-w6-en-q3" value="a"> Integration testing</label><label class="quiz-option"><input type="radio" name="course-w6-en-q3" value="b"> Usability testing</label><label class="quiz-option"><input type="radio" name="course-w6-en-q3" value="c"> Regression testing</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>4. What is dynamic testing?</p><label class="quiz-option"><input type="radio" name="course-w6-en-q4" value="a"> Executing software and observing behavior</label><label class="quiz-option"><input type="radio" name="course-w6-en-q4" value="b"> Reviewing a document without execution</label><label class="quiz-option"><input type="radio" name="course-w6-en-q4" value="c"> Estimating project cost</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer"><p>5. What should a test strategy define?</p><label class="quiz-option"><input type="radio" name="course-w6-en-q5" value="a"> Scope, risks, approach, environment, and exit criteria</label><label class="quiz-option"><input type="radio" name="course-w6-en-q5" value="b"> Only the release date</label><label class="quiz-option"><input type="radio" name="course-w6-en-q5" value="c"> Only the number of testers</label><p class="quiz-result" aria-live="polite"></p></div><button type="button" class="quiz-check">Check answers</button><p class="quiz-feedback" aria-live="polite"></p></section>

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-06" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
