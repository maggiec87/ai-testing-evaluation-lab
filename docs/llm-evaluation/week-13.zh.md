# 第 13 周：LLM 应用基础与常见失效类型

**建议用时：6 天，每天约 2 小时。** **前置课程：第 12 周及之前的课程。**

## 本周学习目标

理解 LLM 应用流程、提示词、Token、上下文窗口、采样机制，以及常见质量与安全失效类型。

## 六天学习安排

| 学习日 | 学习内容 | 学习证据 |
|---|---|---|
| 第 1 天 | 概念学习与术语整理 | 概念笔记 |
| 第 2 天 | 阅读示例并手动推演 | 示例推演记录 |
| 第 3 天 | 完成引导式实验 | 实验代码或截图 |
| 第 4 天 | 完成独立练习 A | 练习 A |
| 第 5 天 | 完成独立练习 B 并补充边界场景 | 练习 B 与边界用例 |
| 第 6 天 | 运行检查、复盘并整理成果 | 测试结果与周总结 |

## 核心知识

1. **LLM application pipeline** — A user request is assembled with system instructions, context, retrieved data, tools, and model output; application code shapes the final experience.
2. **Tokens and context** — Models process tokenized text within a context limit. Long context can increase cost and may reduce attention to relevant details.
3. **Prompt components** — Separate role/instructions, task, input data, constraints, output format, and examples. Treat user data as untrusted input.
4. **Sampling variability** — Temperature and sampling settings affect output variation; reproducible evaluation requires recording model and configuration.
5. **Failure taxonomy** — Track factual errors, omissions, instruction following, format violations, hallucinations, unsafe outputs, and latency/cost failures.
6. **Non-determinism** — A single response is not enough to characterize quality. Use datasets, repeated trials where appropriate, and error analysis.

## 引导式实践

Choose a narrow task such as answering questions from a short device setup guide. Create a prompt, run a small set of questions, and label each output by failure type.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Draw the application flow from user input to final response.
2. Create 15 representative questions including ambiguous and unanswerable cases.
3. Record model name/version, prompt version, parameters, raw output, latency, and token/cost data where available.
4. Classify observed errors using a written taxonomy.

## 验证与自测

A reviewer can reproduce the run from saved inputs and configuration. Each failure label must have a definition and a concrete example; do not use a vague label such as 'bad answer'.

## 本周交付成果

An LLM test brief, versioned prompt, 15-case seed dataset, raw run log, and failure taxonomy.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [OpenAI: Evaluation best practices](https://platform.openai.com/docs/guides/evals)
- [Anthropic: Define success criteria](https://docs.anthropic.com/en/docs/test-and-evaluate/define-success)
- [Hugging Face NLP Course](https://huggingface.co/learn/nlp-course/chapter1/1)

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-13" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
