# Week 14 — Evaluation Datasets, Test Cases, Rubrics and Human Review

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Week 13 and earlier modules.**

## Learning objectives

Build a high-quality evaluation dataset with representative cases, reference answers, rubrics, metadata, and a consistent human-review process.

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

1. **Dataset design** — Sample real user intents and risk areas; include common, edge, ambiguous, adversarial, and unanswerable cases.
2. **Golden/reference answers** — A reference can be an exact answer, key facts, acceptable answer range, or evidence sources depending on task.
3. **Rubric design** — Define dimensions, scoring scale, observable criteria, and examples for each score. Avoid vague adjectives.
4. **Annotation guidelines** — Document how reviewers handle partial correctness, missing evidence, ambiguity, and disagreement.
5. **Dataset versioning** — Store stable case IDs, source, category, expected behavior, labels, and version history.
6. **Sampling and representativeness** — Track category distribution and known gaps; avoid evaluating only easy examples.

## Guided hands-on lab

Build a 30-case dataset for a documentation QA assistant. Include answerable, unanswerable, multi-step, ambiguous, version-specific, and safety-sensitive questions. Add expected facts and source passages.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Create a JSONL or CSV schema with case_id, query, category, reference, evidence, and risk.
2. Write a 1–5 rubric for correctness and evidence support.
3. Have two reviewers independently score at least 10 cases and compare disagreement.
4. Revise ambiguous cases and document dataset version 1.1.

## Validation and self-check

Validate every record against a schema; IDs must be unique, required fields present, categories valid, and references traceable. Calculate reviewer agreement descriptively and inspect disagreements.

## Weekly deliverable

A versioned evaluation dataset with at least 30 cases, annotation guide, rubric, and reviewer calibration notes.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [OpenAI Evals](https://platform.openai.com/docs/guides/evals)
- [Anthropic Evaluation Guide](https://docs.anthropic.com/en/docs/test-and-evaluate/define-success)
- [NIST AI RMF Playbook](https://airc.nist.gov/airmf-resources/playbook/)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-14" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
