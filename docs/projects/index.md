# Portfolio Projects

The purpose of the portfolio is to demonstrate practical judgment and reproducible engineering work—not simply familiarity with tool names.

Build the projects in sequence. Each project should include source code, setup instructions, test data, execution steps, results, limitations, and a short explanation of design choices.

## Project 1 — API Automation Suite

**Build after:** Python, testing fundamentals, HTTP, and pytest.

Demonstrate API request/response understanding, positive/negative/boundary test cases, assertions on status codes and business rules, reusable fixtures, and CI execution with GitHub Actions.

**Acceptance evidence:**
- A documented test scope and environment.
- A set of meaningful API tests.
- A successful local run and CI run.
- At least one intentionally failing test to demonstrate that the suite detects a defect.
- A report of coverage gaps and limitations.

Use a public practice API or a local mock service. Do not send secrets or personal data to public test services.

## Project 2 — LLM Evaluation Framework

**Build after:** LLM basics, dataset design, evaluation rubrics, and Python testing.

Demonstrate a versioned set of representative prompts and expected criteria, separate criteria for correctness/relevance/faithfulness/refusal behavior, repeatable scoring and human review, error categorization, and awareness of nondeterminism and judge-model limitations.

**Acceptance evidence:**
- Dataset schema and sample cases.
- Metric definitions and scoring rubric.
- Baseline results with raw outputs.
- Error analysis and limitations.
- Reproducible instructions.

## Project 3 — RAG Evaluation Workbench

**Build after:** Project 2 and RAG fundamentals.

A suitable domain is technical product documentation. Evaluate whether the system retrieves the right manual passages, answers only from supported information, cites the correct source, and admits when the documentation has no answer.

Demonstrate retrieval relevance and ranking, clearly defined retrieval measures, answer correctness and faithfulness, citation accuracy, unanswerable questions, and conflicting source content.

**Acceptance evidence:**
- A versioned question set with expected source documents.
- Retrieval and answer evaluation results.
- Failure categories separating retrieval errors from generation errors.
- Examples of correct, partially correct, and unsupported answers.
- A concise report with limitations.

## Project 4 — Agent Evaluation (extension)

Test whether an agent completes a task, selects the right tools, handles tool errors, respects constraints, and stops when it should.

Track task success rate, tool selection and argument correctness, step count, recovery from tool failures, policy/safety violations, and latency/cost where measurable.

Do not evaluate an agent only by its final text. Inspect the trace and intermediate actions.

## Portfolio quality checklist

- [ ] The problem and scope are clearly explained.
- [ ] Setup and execution are reproducible.
- [ ] Test data and evaluation criteria are versioned.
- [ ] Results include raw evidence, not just a summary score.
- [ ] Failure cases are analyzed.
- [ ] Limitations and known gaps are documented.
- [ ] The README explains what you personally implemented and learned.
