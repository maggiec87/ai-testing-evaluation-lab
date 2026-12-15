# AI Testing & Evaluation Lab

[**Open the learning website**](https://maggiec87.github.io/ai-testing-evaluation-lab/) · [GitHub repository](https://github.com/maggiec87/ai-testing-evaluation-lab)

A hands-on learning and portfolio repository focused on software testing, test automation, and the evaluation of AI applications.

**Learning approach:** learn the testing fundamentals first, then apply them to APIs, web applications, LLMs, RAG systems, and AI agents.

## Goals

- Build practical Python skills for testing.
- Understand software testing principles and test design.
- Automate API and web application tests.
- Evaluate LLM outputs for quality, reliability, and safety.
- Test RAG retrieval and answer grounding.
- Evaluate AI agent task completion and tool use.
- Publish reproducible projects that demonstrate engineering judgment.

## Learning roadmap

| Stage | Focus | Main outcome |
|---|---|---|
| 1 | Python fundamentals | Write and understand small Python programs |
| 2 | Software testing foundations | Design test cases and report defects |
| 3 | API test automation | Build a maintainable pytest + requests test suite |
| 4 | Web test automation | Automate key browser workflows with Playwright |
| 5 | LLM evaluation | Build a repeatable evaluation dataset and metrics |
| 6 | RAG evaluation | Measure retrieval quality and answer grounding |
| 7 | Agent evaluation | Test task completion, tool use, and failure handling |
| 8 | Portfolio & interview preparation | Present projects, results, and design decisions |

See [the 24-week roadmap](learning-roadmap/24-week-roadmap.md).

## Repository structure

```text
learning-roadmap/       Study plan and milestones
01-python-fundamentals/ Python practice, starting with beginner exercises
02-software-testing/    Test design and QA fundamentals
03-api-automation/      API testing with pytest and requests
04-web-automation/      Browser automation with Playwright
05-llm-evaluation/      LLM quality and reliability evaluation
06-rag-evaluation/      Retrieval and grounded-answer evaluation
07-agent-evaluation/    Agent workflow and tool-use evaluation
projects/               End-to-end portfolio projects
.github/workflows/      Continuous integration
```

## Getting started

Recommended environment: **Python 3.12**.

1. Install Python 3.12 and Git.
2. Clone this repository.
3. Create and activate a virtual environment.
4. Install the starter dependencies.
5. Run the tests.

```bash
git clone https://github.com/maggiec87/ai-testing-evaluation-lab.git
cd ai-testing-evaluation-lab

python -m venv .venv
# Windows PowerShell
.venv\Scripts\Activate.ps1
# macOS / Linux
source .venv/bin/activate

python -m pip install -r requirements.txt
python -m pytest
```

## Current status

- [x] Repository initialized
- [x] Learning roadmap added
- [x] Python starter exercise and test added
- [x] Basic CI workflow added
- [ ] Software testing foundations
- [ ] API automation project
- [ ] LLM evaluation project
- [ ] RAG evaluation project
- [ ] Agent evaluation project

Progress will be updated as each topic is studied and implemented. Do not treat a topic as complete until its exercises and evidence are committed.

## Principles

1. **Understand before automating.** Learn what a test proves and what it does not prove.
2. **Make evaluation reproducible.** Keep datasets, test conditions, metrics, and results versioned.
3. **Separate expected behavior from observed output.** Avoid changing evaluation criteria to fit a model's answer.
4. **Include failure cases.** Test invalid inputs, missing context, uncertainty, and boundary conditions.
5. **Document limitations.** Metrics are evidence, not guarantees of quality or safety.

## Tech stack (introduced progressively)

Python, pytest, requests, Playwright, GitHub Actions, and later selected LLM/RAG evaluation tools such as DeepEval and Ragas.

Only install tools when a learning stage needs them.

## Language

The repository is primarily written in English for portfolio presentation. Chinese notes may be added when they make difficult concepts easier to learn.
