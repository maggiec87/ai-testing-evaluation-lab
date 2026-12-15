# Defect Reporting and Exploratory Testing

## Learning objectives

Reproduce a defect, distinguish severity from priority, and write a report that helps an engineer investigate it.

## 1. What is a defect?

A defect is a flaw in a product or system that may cause it to behave differently from an expected requirement or specification. A useful report is based on observable evidence. Avoid guessing the root cause unless you have evidence.

## 2. A reproducible defect report

Include:

- **Title:** concise summary of the problem and affected area.
- **Environment:** application version, operating system, browser/device, and relevant configuration.
- **Preconditions:** state required before reproducing the issue.
- **Steps to reproduce:** numbered, specific actions.
- **Expected result:** behavior required by the specification.
- **Actual result:** what happened.
- **Reproducibility:** always, intermittent, or once.
- **Evidence:** screenshot, video, logs, request/response, or test data.
- **Severity and priority:** impact and urgency, according to the team's definitions.

Example training scenario:

| Field | Example |
|---|---|
| Title | Save button accepts a 33-character device name |
| Environment | Web UI, test build 1.0 |
| Preconditions | User is signed in |
| Steps | Enter 33 characters in Device Name; select Save |
| Expected | Validation message appears; value is not saved |
| Actual | Value is saved without an error |
| Reproducibility | 5/5 attempts |
| Severity | Assess using team impact criteria |

This is a simulated example, not a claim about a real product.

## 3. Severity vs priority

- **Severity** describes the impact of the defect on users, the system, data, or business operations.
- **Priority** describes how urgently the team should address it.

A high-severity issue is often high priority, but the two are not identical. Follow the team's agreed definitions.

## 4. Exploratory testing

Exploratory testing combines learning, test design, and execution. The tester investigates the product and adapts based on observations.

A simple session charter:

- **Target:** device-name configuration.
- **Mission:** explore validation, persistence, and error handling.
- **Timebox:** 30 minutes.
- **Ideas:** empty input, long input, spaces, special characters, repeated save, refresh, network interruption.
- **Evidence:** notes, defects, screenshots, and unanswered questions.

Exploratory testing is structured investigation, not random clicking.

## 5. Practice

Create two defect reports for a sample form. One should describe a validation defect; the other should describe a persistence or error-message defect. Clearly label simulated behavior as a training example.

Ask a peer to follow your reproduction steps. If they cannot reproduce the issue, improve the report.

## Completion criteria

- Another person can follow your steps without guessing.
- Expected and actual results are separate and specific.
- Evidence supports the report.
- Severity and priority are justified, not chosen arbitrarily.

## References

- [ISTQB Foundation Level](https://istqb.org/certifications/certified-tester-foundation-level/)
- [ISTQB Glossary](https://glossary.istqb.org/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
