# Week 19 — RAG Answer Quality, Groundedness and Citation Validation

**Time: six study days, about two hours per day.** Prerequisite: complete the preceding phase.

## Learning objectives

Evaluate answer relevance, faithfulness, completeness, citation correctness, and appropriate abstention.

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

1. Context relevance: retrieved passages must help answer the actual question.
2. Faithfulness: classify factual claims as supported, contradicted, or unsupported by context.
3. Answer relevance: the answer must address the intent and all requested sub-questions.
4. Citation precision: every citation must exist and support the associated claim.
5. Completeness: check required facts, constraints, and steps are not omitted.
6. Abstention: communicate uncertainty when evidence is missing or conflicting.

## Guided hands-on lab

Annotate claims and supporting passages for 10 answers. Add deterministic checks for source IDs. Include unanswerable and conflicting-source cases. Compare automated scoring with human review.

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

A RAG evaluation report with per-case scores, claim/evidence mapping, citation checks, and prioritized fixes.

## Completion gate

- Explain the core concepts in your own words.
- Complete the independent exercises and keep reviewable evidence.
- Run validation and fix failures, or document unresolved causes.
- Explain the deliverable, its limitations, and next improvements.

## Authoritative resources

- [Ragas](https://docs.ragas.io/)
- [DeepEval](https://docs.confident-ai.com/)
- [LangSmith Evaluation](https://docs.smith.langchain.com/evaluation)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are stored in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-19" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
