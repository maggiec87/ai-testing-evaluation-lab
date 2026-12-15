# Week 17 — RAG Architecture and End-to-End Test Planning

**Time: six study days, about two hours per day.** Prerequisite: complete the preceding phase.

## Learning objectives

Understand the retrieval-augmented generation pipeline and identify component-level and end-to-end failure points.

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

1. Pipeline: ingest, parse, chunk, embed, index, retrieve, rerank, build context, generate, cite.
2. Ingestion: test parsing coverage, metadata, duplicates, document freshness, and access controls.
3. Chunking: verify chunk boundaries, overlap, source IDs, section titles, and version metadata.
4. Retrieval: distinguish candidate retrieval quality from reranking quality.
5. Generation: verify evidence-grounded answers, citations, and abstention when evidence is missing.
6. Observability: record query, retrieved IDs/scores, prompt context, output, citations, latency, and errors safely.

## Guided hands-on lab

Draw a RAG pipeline for a documentation assistant. Create 10 answerable and 5 unanswerable questions. Add stale-document, duplicate-file, ambiguous-query, and permission-boundary cases.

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

A RAG architecture diagram, component test matrix, seed dataset, and observability checklist.

## Completion gate

- Explain the core concepts in your own words.
- Complete the independent exercises and keep reviewable evidence.
- Run validation and fix failures, or document unresolved causes.
- Explain the deliverable, its limitations, and next improvements.

## Authoritative resources

- [LangChain RAG Concepts](https://python.langchain.com/docs/concepts/rag/)
- [LlamaIndex Documentation](https://docs.llamaindex.ai/)
- [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are stored in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-17" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
