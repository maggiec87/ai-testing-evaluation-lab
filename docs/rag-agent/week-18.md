# Week 18 — Retrieval Evaluation: Precision, Recall, MRR and Ranking

**Time: six study days, about two hours per day.** Prerequisite: complete the preceding phase.

## Learning objectives

Evaluate retrievers with labeled relevance judgments and implement precision@k, recall@k, MRR, and ranking comparisons.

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

1. Relevance labels: define relevant document/chunk IDs and graded relevance consistently.
2. Precision@k: relevant results among the top k; useful when irrelevant context is costly.
3. Recall@k: relevant items retrieved among all known relevant items; useful when missing evidence is costly.
4. MRR: rewards a relevant result appearing near the top of the ranking.
5. nDCG: supports graded relevance and position-sensitive ranking quality.
6. Slice analysis: compare query types, languages, document types, freshness, and difficulty.

## Guided hands-on lab

Build a 20-query retrieval benchmark with relevant chunk IDs. Implement precision@k, recall@k, and MRR; unit-test empty results, no relevant results, and rank-position changes. Inspect five misses.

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

A labeled retrieval dataset, tested metric implementation, comparison table, and error analysis.

## Completion gate

- Explain the core concepts in your own words.
- Complete the independent exercises and keep reviewable evidence.
- Run validation and fix failures, or document unresolved causes.
- Explain the deliverable, its limitations, and next improvements.

## Authoritative resources

- [Ragas Metrics](https://docs.ragas.io/en/stable/concepts/metrics/)
- [BEIR Benchmark](https://github.com/beir-cellar/beir)
- [Sentence Transformers Semantic Search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are stored in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-18" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
