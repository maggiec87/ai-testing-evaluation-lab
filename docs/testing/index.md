# Software Testing Foundations

This module introduces software testing before automation. The goal is to learn how to reason about product quality, design meaningful tests, and communicate defects clearly.

## Why this comes before automation

Automation executes checks. It does not decide whether the checks are useful. A beginner who automates without understanding expected behavior may produce many tests that create little confidence.

## Learning outcomes

- Explain the difference between quality assurance, testing, and debugging.
- Describe test levels and test types.
- Turn requirements into test conditions and test cases.
- Apply equivalence partitioning and boundary value analysis.
- Write a clear defect report with reproducible evidence.
- Explain severity and priority.
- Identify basic risks in API and web application testing.

## Course sequence

| Week | Topic | Practice deliverable |
|---|---|---|
| 6 | Testing fundamentals, SDLC, STLC, test levels and types | One-page test strategy |
| 7 | Test conditions, test cases, equivalence partitions, boundaries, decision tables | Test suite for a form or configuration feature |
| 8 | Defect lifecycle, severity vs priority, exploratory testing, SQL and API concepts | Reproducible bug reports and basic queries |

## Practice scenario

Use a simple configuration form as the recurring example:

- A device name is required.
- The name must contain 1–32 characters.
- Leading and trailing spaces are removed.
- The form rejects unsupported characters.
- A successful save displays a confirmation.

You will identify normal, invalid, and boundary cases, then document expected and actual behavior.

## Completion gate

Submit a short test strategy, at least 15 test cases covering normal/negative/boundary conditions, two sample defect reports with evidence, and a reflection explaining which cases should be automated and why.

## Core references

- [ISTQB Foundation Level](https://istqb.org/certifications/certified-tester-foundation-level/)
- [ISTQB Glossary](https://glossary.istqb.org/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)

[Continue to test design](test-design.md) · [Continue to bug reporting](bug-reporting.md)
