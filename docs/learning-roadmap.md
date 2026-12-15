# 24-Week Learning Roadmap

**Target effort:** approximately 2 hours per day, 6 days per week. This is an intensive target, not a job-placement guarantee. If you cannot pass a checkpoint, repeat the relevant practice week before moving on.

[Read how to study and complete each module](study-guide.md) · [Open the authoritative resource library](resources.md)

## Phase 1 — Python foundations (Weeks 1–5)

| Week | Topics | Deliverable |
|---|---|---|
| 1 | Setup, variables, types, input/output | Small Python scripts |
| 2 | Conditions and loops | Input validation exercises |
| 3 | Lists, dictionaries, strings, sets | Data-processing exercises |
| 4 | Functions, modules, imports | Reusable utility functions |
| 5 | Files, JSON, exceptions, HTTP basics, Git | JSON reader and simple API request |

**Checkpoint:** explain and modify your own beginner-level Python code; use functions, collections, files, and exceptions in a small exercise.

## Phase 2 — Software testing foundations (Weeks 6–8)

| Week | Topics | Deliverable |
|---|---|---|
| 6 | QA vs testing, test levels, test types, SDLC/STLC | Test strategy notes |
| 7 | Test design, equivalence partitioning, boundary values, decision tables | Test cases for a sample feature |
| 8 | Defect reports, severity/priority, SQL basics, API concepts | Bug reports and SQL exercises |

**Checkpoint:** write test cases with preconditions, steps, expected results, and evidence. Explain why each test is valuable.

Course materials: [Testing overview](testing/index.md), [Test design](testing/test-design.md), and [Bug reporting](testing/bug-reporting.md).

## Phase 3 — API and web automation (Weeks 9–12)

| Week | Topics | Deliverable |
|---|---|---|
| 9 | pytest, assertions, fixtures, parametrization | Structured pytest suite |
| 10 | HTTP methods, status codes, headers, JSON, requests | API test collection |
| 11 | Playwright basics and browser assertions | Browser smoke tests |
| 12 | Page Object Model, test data, CI with GitHub Actions | Automated test workflow |

**Checkpoint:** run a small automated suite locally and in GitHub Actions; demonstrate that a deliberately failing test is detected.

## Phase 4 — LLM evaluation (Weeks 13–16)

| Week | Topics | Deliverable |
|---|---|---|
| 13 | LLM basics, prompts, tokens, context, common failure modes | LLM testing notes |
| 14 | Evaluation datasets, reference answers, rubrics, human review | Versioned evaluation dataset |
| 15 | Relevance, correctness, faithfulness, hallucination, consistency | Metric definitions and baseline |
| 16 | Safety, refusal behavior, robustness, latency, cost | First LLM evaluation report |

**Checkpoint:** evaluate the same dataset consistently, preserve raw outputs, and explain metric limitations and judge-model risks.

## Phase 5 — RAG and agent evaluation (Weeks 17–21)

| Week | Topics | Deliverable |
|---|---|---|
| 17 | RAG pipeline and failure points | RAG test plan |
| 18 | Retrieval metrics: precision@k, recall@k, MRR | Retrieval evaluation script |
| 19 | Groundedness, answer relevance, citations, no-answer behavior | RAG evaluation report |
| 20 | Agent workflows, tool calling, state, retries, handoffs | Agent test scenarios |
| 21 | Task completion, tool correctness, safety, resilience | Agent evaluation report |

**Checkpoint:** identify whether a failure comes from retrieval, generation, orchestration, or a tool. Support the diagnosis with traces and test evidence.

## Phase 6 — Portfolio and job preparation (Weeks 22–24)

| Week | Topics | Deliverable |
|---|---|---|
| 22 | Polish API automation project | Reproducible project README and test report |
| 23 | Polish LLM/RAG evaluation project | Dataset, metrics, results, limitations |
| 24 | Resume, interview practice, applications | Portfolio overview and interview notes |

## Portfolio projects

1. **API Automation Suite** — pytest, requests, positive/negative cases, clear reports, CI.
2. **LLM Evaluation Framework** — curated dataset, evaluation criteria, repeatable scoring, error analysis.
3. **RAG Evaluation Workbench** — retrieval metrics, answer grounding, citation checks, and unanswerable questions.
4. **Agent Evaluation** — task completion, tool correctness, trace analysis, and resilience.

A useful RAG domain is technical product documentation. Test whether answers are supported by source documents, whether citations point to the correct passages, and whether the system admits when the documentation does not contain an answer.

[Read detailed project acceptance criteria](projects/index.md).

## Weekly study routine

- 25 minutes: theory and concept notes.
- 20 minutes: guided example.
- 55 minutes: independent practice.
- 10 minutes: debugging and evidence.
- 10 minutes: review and Git commit.

Reserve one lighter review day each week.

## Job-search strategy

From around Week 12, compare real job descriptions for QA Automation Engineer, AI QA Engineer, LLM Application Tester, and AI Evaluation roles. Track recurring requirements and adjust later weeks accordingly. An initial role in Python test automation or AI application QA may be a practical bridge toward more specialized AI evaluation work.

**Important:** 24 weeks is an ambitious foundation-building schedule. Becoming competitive for an AI evaluation role may require additional time, deeper coding practice, and interview preparation. Judge progress by demonstrated skills and project evidence, not by the calendar alone.
