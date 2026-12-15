# Week 10 — HTTP and REST API Testing with requests

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Week 9 and earlier modules.**

## Learning objectives

Understand HTTP semantics and write automated API checks for status codes, headers, JSON bodies, errors, and response timing.

## Six-day study plan

| Session | Focus | Evidence |
|---|---|---|
| Day 1 | Study the core concepts and build a glossary. | Concept notes |
| Day 2 | Read and manually trace the guided examples. | Worked-example notes |
| Day 3 | Complete the guided lab and save evidence. | Lab code or screenshots |
| Day 4 | Complete independent exercise A. | Exercise A |
| Day 5 | Complete independent exercise B and add edge cases. | Exercise B and edge cases |
| Day 6 | Run checks, review failures, and package the deliverable. | Test results and weekly review |

## Core concepts

1. **HTTP request/response** — A request has method, URL, headers, and optional body. A response has status, headers, and optional body.
2. **Methods and semantics** — GET retrieves, POST submits/creates, PUT replaces, PATCH partially updates, and DELETE removes resources; verify the actual API contract.
3. **Status code families** — 2xx indicates success, 3xx redirection, 4xx client-side issue, and 5xx server-side failure; exact codes matter.
4. **JSON contracts** — Validate required keys, types, allowed values, nested structures, and behavior when fields are absent or null.
5. **Authentication and headers** — Test required authorization, content type, accept headers, and safe handling of invalid credentials.
6. **Negative and resilience tests** — Test malformed payloads, missing fields, unsupported methods, timeouts, and server errors without overloading services.

## Guided hands-on lab

Use a public practice API or a local mock API. Write requests-based tests for GET list/detail, POST creation, invalid input, missing resource, and response schema. Never send destructive requests to a real service without permission.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Create a reusable API client helper with a base URL and timeout.
2. Assert status code, content type, JSON keys, and one business rule.
3. Test missing/invalid parameters and a non-existent resource.
4. Capture elapsed time and explain why one timing sample is not a performance benchmark.

## Validation and self-check

Tests must use explicit timeouts, avoid hard-coded secrets, validate both status and response content, and produce useful assertion messages. Mark tests that depend on external network availability.

## Weekly deliverable

A requests + pytest API test suite, sample environment configuration, and an API test report with pass/fail evidence.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [Requests Quickstart](https://requests.readthedocs.io/en/latest/user/quickstart/)
- [MDN HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [Postman API Testing](https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts/)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-10" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
