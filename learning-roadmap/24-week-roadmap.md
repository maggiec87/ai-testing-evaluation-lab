# 24-Week AI Testing & Evaluation Roadmap

**Target effort:** about 2 hours per day, 6 days per week (approximately 288–336 hours depending on the week).

This is an intensive plan, not a job-placement guarantee. Progress depends on practice quality, prior experience, and the requirements of target roles. Begin reviewing job descriptions during the plan rather than waiting until the end.

## Phase 1 — Python foundations (Weeks 1–5)

| Week | Topics | Deliverable |
|---|---|---|
| 1 | Setup, variables, types, input/output | Small Python scripts |
| 2 | Conditions and loops | Input validation exercises |
| 3 | Lists, dictionaries, strings, sets | Data-processing exercises |
| 4 | Functions, modules, imports | Reusable utility functions |
| 5 | Files, JSON, exceptions, HTTP basics, Git | JSON reader and simple API request |

**Checkpoint:** explain and modify your own beginner-level Python code without copying blindly.

## Phase 2 — Software testing foundations (Weeks 6–8)

| Week | Topics | Deliverable |
|---|---|---|
| 6 | QA vs testing, test levels, test types, SDLC/STLC | Test strategy notes |
| 7 | Test design, equivalence partitioning, boundary values, decision tables | Test cases for a sample feature |
| 8 | Defect reports, severity/priority, SQL basics, API concepts | Bug reports and SQL exercises |

**Checkpoint:** write clear test cases with preconditions, steps, expected results, and evidence.

## Phase 3 — API and web automation (Weeks 9–12)

| Week | Topics | Deliverable |
|---|---|---|
| 9 | pytest, assertions, fixtures, parametrization | Structured pytest suite |
| 10 | HTTP methods, status codes, headers, JSON, requests | API test collection |
| 11 | Playwright basics and browser assertions | Browser smoke tests |
| 12 | Page Object Model, test data, CI with GitHub Actions | Automated test workflow |

**Checkpoint:** run a small automated suite locally and in GitHub Actions.

## Phase 4 — LLM evaluation (Weeks 13–16)

| Week | Topics | Deliverable |
|---|---|---|
| 13 | LLM basics, prompts, tokens, context, common failure modes | LLM testing notes |
| 14 | Evaluation datasets, reference answers, rubrics, human review | Versioned evaluation dataset |
| 15 | Relevance, correctness, faithfulness, hallucination, consistency | Metric definitions and baseline |
| 16 | Safety, refusal behavior, robustness, latency, cost | First LLM evaluation report |

**Checkpoint:** evaluate the same dataset consistently and explain the limits of each metric.

## Phase 5 — RAG and agent evaluation (Weeks 17–21)

| Week | Topics | Deliverable |
|---|---|---|
| 17 | RAG pipeline and failure points | RAG test plan |
| 18 | Retrieval metrics: precision@k, recall@k, MRR | Retrieval evaluation script |
| 19 | Groundedness, answer relevance, citations, no-answer behavior | RAG evaluation report |
| 20 | Agent workflows, tool calling, state, retries, handoffs | Agent test scenarios |
| 21 | Task completion, tool correctness, safety, resilience | Agent evaluation report |

**Checkpoint:** identify whether a failure comes from retrieval, generation, orchestration, or a tool.

## Phase 6 — Portfolio and job preparation (Weeks 22–24)

| Week | Topics | Deliverable |
|---|---|---|
| 22 | Polish API automation project | Reproducible project README and test report |
| 23 | Polish LLM/RAG evaluation project | Dataset, metrics, results, limitations |
| 24 | Resume, interview practice, applications | Portfolio overview and interview notes |

## Suggested portfolio projects

1. **API Automation Suite** — pytest, requests, positive/negative cases, clear reports, CI.
2. **LLM Evaluation Framework** — curated dataset, evaluation criteria, repeatable scoring, error analysis.
3. **RAG Evaluation Workbench** — retrieval metrics, answer grounding, citation checks, and unanswerable questions.

A useful RAG domain is technical product documentation: test whether answers are supported by source documents, whether citations point to the right passages, and whether the system admits when the documentation does not contain an answer.

## Weekly study routine

- 30 minutes: learn one core concept.
- 60 minutes: write and run code or test cases.
- 20 minutes: debug and explain what happened.
- 10 minutes: record notes and commit the work.

Reserve one lighter review day each week.

## Job-search strategy

From around Week 12, compare real job descriptions for QA Automation Engineer, AI QA Engineer, LLM Application Tester, and AI Evaluation roles. Track recurring requirements and adjust the later weeks accordingly. An initial role in Python test automation or AI application QA may be a practical bridge toward more specialized AI evaluation work.
