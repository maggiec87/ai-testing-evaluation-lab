# Week 22 — Portfolio Project 1: Production-Style API Automation Suite

**Time: six study days, about two hours per day.** Prerequisite: complete the preceding phase.

## Learning objectives

Package API testing work as a reproducible portfolio project with architecture, coverage, CI, reports, and clear documentation.

## Six-day study plan

| Session | Focus | Evidence |
|---|---|---|
| Day 1 | Study core concepts and build a glossary | Concept notes |
| Day 2 | Trace worked examples manually | Trace notes |
| Day 3 | Complete guided lab and save evidence | Code/screenshots/logs |
| Day 4 | Complete independent practice part 1 | Exercise results |
| Day 5 | Complete part 2 and add edge cases | Edge cases |
| Day 6 | Run checks, review, and package evidence | Test results and summary |

## Core concepts

1. Portfolio evidence: explain problem, risk, strategy, implementation, results, and trade-offs.
2. Coverage: include critical endpoints, positive/negative/boundary, auth, schema, and business rules.
3. Structure: separate clients, schemas, data, fixtures, tests, and configuration.
4. CI/reporting: provide one-command local execution and visible CI results.
5. Reliability: use deterministic fixtures, timeouts, and safe cleanup.
6. Communication: state scope, exclusions, limitations, and reproduction steps.

## Guided hands-on lab

Refactor Weeks 9–12 work into a clean repository. Add a coverage matrix, README, environment configuration, CI workflow, and sample report. Verify from a clean checkout.

Suggested workflow:

1. Define the system under test, inputs, expected outcomes, and risks.
2. Build the smallest working version, then add boundary and failure cases.
3. Keep raw inputs, outputs, logs, and run configuration for reproducibility.
4. Diagnose failures rather than merely changing assertions to make tests pass.

## Independent exercises

1. Apply the week's concepts to a real or simulated product scenario.
2. Complete at least three positive, negative, or boundary checks.
3. Document one failure with a root-cause hypothesis and verification steps.
4. Commit code, data, or test evidence to your Git repository.

## Validation and self-check

Check that the work is reproducible, inputs and expected outcomes are explicit, and failures are supported by evidence. For code, write pytest checks for normal, invalid, and boundary inputs. For model evaluation, preserve raw outputs, model configuration, and dataset version.

## Weekly deliverable

A shareable API automation repository, test matrix, CI workflow, and sample report.

## Completion gate

- Explain the core concepts in your own words.
- Complete the independent exercises and keep reviewable evidence.
- Run validation and fix failures, or document unresolved causes.
- Explain the deliverable, its limitations, and next improvements.

## Authoritative resources

- [GitHub Actions](https://docs.github.com/en/actions)
- [pytest](https://docs.pytest.org/en/stable/)
- [Requests](https://requests.readthedocs.io/en/latest/)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are stored in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-22" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
