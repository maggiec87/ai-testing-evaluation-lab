# Authoritative Learning Resources

This page prioritizes official documentation, recognized standards bodies, and primary technical sources. Use the course lessons for sequence and explanation; use these references to verify details and deepen your understanding.

Do not try to read every resource at once. Open only the links listed in the current week's lesson. Most resources are free to read; certification exams and some hosted services may cost money.

## 1. Python and programming foundations

| Resource | Why it matters | When to use it |
|---|---|---|
| [Python Tutorial](https://docs.python.org/3/tutorial/) | Official language tutorial covering syntax, data structures, functions, files, exceptions, and modules | Weeks 1–5 |
| [Python Library Reference](https://docs.python.org/3/library/) | Official reference for built-in modules and standard library behavior | As needed |
| [Python Packaging User Guide](https://packaging.python.org/en/latest/) | Guidance on environments, packages, and dependency management | Environment setup |
| [Pro Git Book](https://git-scm.com/book/en/v2) | Detailed reference for Git concepts and workflows | Git fundamentals |

The official Python tutorial can feel dense to a beginner. Read the matching course lesson first, then use the official tutorial as a reference.

## 2. Software testing and quality

| Resource | Why it matters | When to use it |
|---|---|---|
| [ISTQB Certified Tester Foundation Level](https://istqb.org/certifications/certified-tester-foundation-level/) | Recognized syllabus covering testing fundamentals, test activities, test design, and defect management | Weeks 6–8 |
| [ISTQB Glossary](https://glossary.istqb.org/) | Standardized testing terminology | Throughout testing study |
| [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/) | Structured security testing guidance for web applications | Security testing |
| [OWASP API Security Project](https://owasp.org/www-project-api-security/) | Common API security risks and testing concerns | API testing |

ISTQB is a useful syllabus and vocabulary reference; it is not a substitute for practical test design and execution.

## 3. API, browser, and automation testing

| Resource | Why it matters | When to use it |
|---|---|---|
| [pytest Documentation](https://docs.pytest.org/en/stable/) | Official framework guide for tests, assertions, fixtures, and parametrization | Weeks 9–10 |
| [Requests Documentation](https://requests.readthedocs.io/en/latest/) | Python HTTP client reference | Week 10 |
| [Playwright for Python](https://playwright.dev/python/docs/intro) | Official browser automation guide | Weeks 11–12 |
| [Postman Learning Center](https://learning.postman.com/) | API concepts, collections, requests, and API workflows | API fundamentals |
| [MDN HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview) | Reference for HTTP request/response concepts | Week 10 |
| [GitHub Actions Documentation](https://docs.github.com/en/actions) | Official CI workflow documentation | Week 12 |

## 4. LLM evaluation and AI quality

| Resource | Why it matters | When to use it |
|---|---|---|
| [OpenAI Evals guide](https://platform.openai.com/docs/guides/evals) | Evaluation datasets, graders, and iterative model/application evaluation | Weeks 13–16 |
| [Anthropic — Define success criteria and build evaluations](https://docs.anthropic.com/en/docs/test-and-evaluate/define-success) | Practical guidance on defining success criteria and evaluation cases | Weeks 14–16 |
| [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) | Risk-oriented framework for trustworthy AI design, measurement, and management | AI quality and risk |
| [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) | Security risks specific to LLM-powered applications | Safety and security testing |

LLM quality is multidimensional. A single score cannot establish that an application is correct, safe, or reliable. Combine automated metrics, human review, adversarial cases, and application-specific acceptance criteria.

## 5. RAG and agent evaluation tools

| Resource | Why it matters | When to use it |
|---|---|---|
| [Ragas Documentation](https://docs.ragas.io/) | Metrics and workflows for evaluating RAG systems and LLM applications | Weeks 18–19 |
| [DeepEval Documentation](https://docs.confident-ai.com/) | LLM evaluation framework, metrics, and testing workflows | Weeks 15–21 |
| [LangSmith Evaluation](https://docs.smith.langchain.com/evaluation) | Dataset-based evaluation and tracing workflows | RAG and agent projects |

These are tools, not universal standards. Learn the evaluation problem and metric assumptions before adopting a framework.

## 6. Recommended reading order

1. Python Tutorial — matching sections only.
2. ISTQB Foundation syllabus — testing fundamentals and test design.
3. HTTP overview, Requests, and Postman Learning Center.
4. pytest and Playwright official documentation.
5. OpenAI and Anthropic evaluation guidance.
6. NIST AI RMF and OWASP LLM security guidance.
7. Ragas, DeepEval, and LangSmith documentation when building the relevant project.

Prefer current official documentation over old tutorials or copied snippets. Check assumptions, version numbers, and metric limitations before relying on a resource.
