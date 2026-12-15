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
