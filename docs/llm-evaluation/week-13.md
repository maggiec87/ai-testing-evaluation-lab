# Week 13 — LLM Application Basics and Failure Taxonomy

**Time: 6 study days, about 2 hours per day.** **Prerequisite: Week 12 and earlier modules.**

## Learning objectives

Understand the LLM application pipeline, prompts, tokens, context windows, sampling, and common quality and safety failure modes.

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

1. **LLM application pipeline** — A user request is assembled with system instructions, context, retrieved data, tools, and model output; application code shapes the final experience.
2. **Tokens and context** — Models process tokenized text within a context limit. Long context can increase cost and may reduce attention to relevant details.
3. **Prompt components** — Separate role/instructions, task, input data, constraints, output format, and examples. Treat user data as untrusted input.
4. **Sampling variability** — Temperature and sampling settings affect output variation; reproducible evaluation requires recording model and configuration.
5. **Failure taxonomy** — Track factual errors, omissions, instruction following, format violations, hallucinations, unsafe outputs, and latency/cost failures.
6. **Non-determinism** — A single response is not enough to characterize quality. Use datasets, repeated trials where appropriate, and error analysis.

## Guided hands-on lab

Choose a narrow task such as answering questions from a short device setup guide. Create a prompt, run a small set of questions, and label each output by failure type.

### Suggested procedure

1. Define inputs, expected outcomes, and risks before writing code.
2. Break the task into small steps and record observations as you go.
3. Keep raw inputs, outputs, screenshots, or logs so the result is reproducible.
4. Include at least one failure scenario and identify the layer where it occurs.

## Independent exercises

1. Draw the application flow from user input to final response.
2. Create 15 representative questions including ambiguous and unanswerable cases.
3. Record model name/version, prompt version, parameters, raw output, latency, and token/cost data where available.
4. Classify observed errors using a written taxonomy.

## Validation and self-check

A reviewer can reproduce the run from saved inputs and configuration. Each failure label must have a definition and a concrete example; do not use a vague label such as 'bad answer'.

## Weekly deliverable

An LLM test brief, versioned prompt, 15-case seed dataset, raw run log, and failure taxonomy.

## Completion gate

Move on only when all of the following are true:

- Explain the core concepts in your own words rather than memorizing terms.
- Complete the independent exercises and keep code, test cases, or analysis evidence.
- Validation meets the weekly requirements; failures are fixed or documented.
- Present the weekly deliverable and explain at least one limitation or improvement.

## Authoritative resources

- [OpenAI: Evaluation best practices](https://platform.openai.com/docs/guides/evals)
- [Anthropic: Define success criteria](https://docs.anthropic.com/en/docs/test-and-evaluate/define-success)
- [Hugging Face NLP Course](https://huggingface.co/learn/nlp-course/chapter1/1)

## My Notes

Record concepts, code snippets, questions, and review points. Notes are saved in this browser and can be exported as Markdown.

<div class="course-notes" data-course-notes="week-13" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="Write your notes for this week..." aria-label="My Notes"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">Save notes</button>
    <button type="button" class="course-notes-export">Export Markdown</button>
    <button type="button" class="course-notes-clear">Clear notes</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
