# Week 20 — AI Agents, Tool Calling, State and Workflow Testing

**Time: six study days, about two hours per day.** Prerequisite: complete the preceding phase.

## Learning objectives

Understand agent execution loops and test tool selection, arguments, state transitions, retries, handoffs, and completion.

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

1. Agent loop: observe input, select action, call tool, inspect result, continue or stop.
2. Tool contracts: name, description, input schema, permissions, side effects, and errors.
3. State and memory: distinguish turn state, task state, and persistent memory.
4. Orchestration: compare single-agent, router, planner/executor, and multi-agent patterns.
5. Retries and idempotency: prevent duplicate side effects during retries.
6. Handoffs and stopping: test escalation, approval, timeout, and maximum-step behavior.

## Guided hands-on lab

Build a mocked read-only agent with three tools. Test correct/incorrect tool selection, invalid arguments, tool errors, retries, and termination. Simulate approval before any write action.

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

An agent workflow diagram, tool contract tests, trace examples, and success/failure test matrix.

## Completion gate

- Explain the core concepts in your own words.
- Complete the independent exercises and keep reviewable evidence.
- Run validation and fix failures, or document unresolved causes.
- Explain the deliverable, its limitations, and next improvements.

## Authoritative resources

- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
- [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview)
- [Anthropic Tool Use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are stored in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-20" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
