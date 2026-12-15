# Week 23 — Portfolio Project 2: LLM and RAG Evaluation Workbench

**Time: six study days, about two hours per day.** Prerequisite: complete the preceding phase.

## Learning objectives

Package datasets, metrics, repeatable runs, traceable results, error analysis, and limitations into a demonstrable project.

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

1. Evaluation workflow: version dataset/prompt, run system, store outputs, score, aggregate, and inspect regressions.
2. Reproducibility: record model, prompt, parameters, retrieval settings, timestamp, and dataset version.
3. Metric transparency: define formulas, scales, thresholds, judge prompts, and known weaknesses.
4. Error analysis: group failures by retrieval, context, generation, citation, safety, and data quality.
5. Comparative experiments: compare baseline and candidate on the same dataset.
6. Responsible reporting: state sample size, domain, and limitations.

## Guided hands-on lab

Build a CLI workbench that reads JSONL cases, joins model outputs, runs deterministic checks, exports CSV/JSON, and generates a Markdown summary. Compare two configurations.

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

An evaluation repository with dataset, runner, metrics, results, report, and limitations.

## Completion gate

- Explain the core concepts in your own words.
- Complete the independent exercises and keep reviewable evidence.
- Run validation and fix failures, or document unresolved causes.
- Explain the deliverable, its limitations, and next improvements.

## Authoritative resources

- [OpenAI Evals](https://platform.openai.com/docs/guides/evals)
- [Ragas](https://docs.ragas.io/)
- [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are stored in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-23" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
