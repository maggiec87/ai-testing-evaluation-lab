# Week 16 — LLM Safety, Robustness, Regression, Latency and Cost

**Time: six study days, about two hours per day.** Prerequisite: complete the preceding phase.

## Learning objectives

Test prompt injection, refusal behavior, robustness, regressions, latency, and cost with risk-based scenarios.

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

1. Safety policies: convert allowed, disallowed, and borderline use into testable expected behavior.
2. Prompt injection: test attempts to override instructions or manipulate retrieved content and tools.
3. Refusal quality: detect both unsafe compliance and unnecessary over-refusal.
4. Robustness: vary wording, typos, language, context length, and malformed inputs.
5. Regression: rerun a fixed dataset after prompt, model, retrieval, or code changes.
6. Performance and cost: measure latency distributions and estimated tokens/cost under a documented workload.

## Guided hands-on lab

Create at least 12 safety and robustness cases. Test direct and indirect injection in a sandbox. Compare baseline and changed prompt outputs. Measure p50/p95 latency and estimate cost per 100 requests.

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

A safety suite, regression comparison, latency/cost summary, and prioritized risk report.

## Completion gate

- Explain the core concepts in your own words.
- Complete the independent exercises and keep reviewable evidence.
- Run validation and fix failures, or document unresolved causes.
- Explain the deliverable, its limitations, and next improvements.

## Authoritative resources

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework)
- [OpenAI Safety Best Practices](https://platform.openai.com/docs/guides/safety-best-practices)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are stored in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-16" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
