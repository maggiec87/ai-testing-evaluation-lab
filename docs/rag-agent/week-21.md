# Week 21 — Agent Evaluation: Task Success, Tool Accuracy, Safety and Resilience

**Time: six study days, about two hours per day.** Prerequisite: complete the preceding phase.

## Learning objectives

Evaluate agent outcomes and traces using task success, tool correctness, policy compliance, recovery, and repeatability.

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

1. Task success: define observable completion criteria, not merely a plausible final message.
2. Tool correctness: check selection, arguments, result interpretation, and side effects.
3. Trajectory evaluation: inspect intermediate steps and traces, not only final answers.
4. Safety: test least privilege, approval gates, data boundaries, and injection resistance.
5. Resilience: inject tool errors, latency, partial results, and conflicting observations.
6. Repeatability and cost: track outcome variance, steps, tool calls, latency, and cost.

## Guided hands-on lab

Create a 10-task benchmark with explicit success criteria and allowed tools. Run tasks repeatedly, inject at least three tool failures, and require approval for a simulated destructive action.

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

An agent benchmark, trace-based scorecard, safety report, and root-cause analysis of five failures.

## Completion gate

- Explain the core concepts in your own words.
- Complete the independent exercises and keep reviewable evidence.
- Run validation and fix failures, or document unresolved causes.
- Explain the deliverable, its limitations, and next improvements.

## Authoritative resources

- [OpenAI Agents Tracing](https://openai.github.io/openai-agents-python/tracing/)
- [LangSmith Evaluation](https://docs.smith.langchain.com/evaluation)
- [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are stored in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-21" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
