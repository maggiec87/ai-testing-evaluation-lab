# AI Testing & Evaluation Lab

[**Open the learning website**](https://maggiec87.github.io/ai-testing-evaluation-lab/) · [GitHub repository](https://github.com/maggiec87/ai-testing-evaluation-lab)

**Languages:** English is available at the site root; choose **简体中文** from the language switcher to open the Chinese version under `/zh/`.

A hands-on learning and portfolio repository focused on software testing, test automation, and the evaluation of AI applications.

**Learning approach:** theory → guided example → independent practice → checkpoint → portfolio evidence.

## Start learning

- [Study Guide](docs/study-guide.md) — how to study, practice, and verify progress.
- [24-Week Roadmap](docs/learning-roadmap.md) — the complete learning sequence.
- [Authoritative Resources](docs/resources.md) — official documentation, testing standards, and AI evaluation references.
- [Python Fundamentals](docs/python/index.md) — beginner programming path.
- [Software Testing Foundations](docs/testing/index.md) — test design and defect reporting.
- [Portfolio Projects](docs/projects/index.md) — project scopes and acceptance criteria.

## Learning goals

- Build practical Python skills for testing.
- Understand software testing principles and test design.
- Automate API and web application tests.
- Evaluate LLM outputs for quality, reliability, and safety.
- Test RAG retrieval and answer grounding.
- Evaluate AI agent task completion and tool use.
- Publish reproducible projects that demonstrate engineering judgment.

## Repository structure

```text
learning-roadmap/       Study plan and milestones
01-python-fundamentals/ Python practice and exercises
docs/                   MkDocs learning website
  python/               Python course
  testing/              Software testing course
  projects/             Portfolio project briefs
  resources.md          Curated authoritative references
.github/workflows/      Continuous integration and Pages deployment
```

## Getting started

Recommended environment: **Python 3.12**.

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

## Learning principles

1. **Understand before automating.** Learn what a test proves and what it does not prove.
2. **Make evaluation reproducible.** Keep datasets, test conditions, metrics, and results versioned.
3. **Separate expected behavior from observed output.** Do not change evaluation criteria to fit a model's answer.
4. **Include failure cases.** Test invalid inputs, missing context, uncertainty, and boundary conditions.
5. **Document limitations.** Metrics are evidence, not guarantees of quality or safety.
6. **Do not skip completion gates.** Move forward when you can explain and demonstrate the skill.

The 24-week schedule is an intensive target, not a job-placement guarantee. The website will expand module by module with theory, exercises, checkpoints, and project work.
