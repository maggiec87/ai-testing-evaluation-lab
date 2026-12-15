# Week 15 — LLM Quality Metrics and Model-Based Evaluation

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Week 14 and earlier modules.**

## Learning objectives

Select fit-for-purpose metrics for correctness, relevance, completeness, consistency, and groundedness; understand judge-model limitations.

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

1. **Exact and semantic matching** — Exact match is suitable for constrained outputs; semantic similarity can help but may reward fluent answers that are factually wrong.
2. **Task-specific metrics** — Use classification precision/recall/F1, extraction field accuracy, answer correctness, or ranking metrics according to task.
3. **LLM-as-a-judge** — A judge model can apply a rubric at scale, but may show position, verbosity, style, and self-preference biases.
4. **Pairwise evaluation** — Compare two outputs against the same criteria; randomize order and allow ties to reduce position effects.
5. **Calibration** — Compare automated scores with human labels; inspect false positives/negatives and revise rubric or judge prompt.
6. **Metric triangulation** — Combine deterministic checks, model-based judgments, human review, and qualitative error analysis.

## Guided hands-on lab

Implement a baseline evaluator for the Week 14 dataset. Add deterministic checks for required facts/format and a rubric-based judge prompt for qualitative dimensions. Manually audit a sample.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Choose at least three metrics and explain the question each answers.
2. Implement one deterministic metric in Python.
3. Draft a judge prompt with explicit scoring anchors and evidence requirements.
4. Compare judge scores with human scores on 10–15 cases and document disagreement.

## Validation and self-check

The evaluator must produce per-case scores and an aggregate summary. Validate score ranges, handle missing outputs, and include at least five manually inspected disagreements or edge cases.

## Weekly deliverable

A metric specification, baseline evaluation script, per-case result file, and short metric-validity report.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [OpenAI Evals](https://platform.openai.com/docs/guides/evals)
- [DeepEval Documentation](https://docs.confident-ai.com/)
- [HELM Benchmark](https://crfm.stanford.edu/helm/)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-15" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
