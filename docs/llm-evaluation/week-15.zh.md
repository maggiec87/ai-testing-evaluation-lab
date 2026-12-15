# 第 15 周：LLM 质量指标与模型辅助评估

**建议用时：6 天，每天约 2 小时。** **前置课程：第 14 周及之前的课程。**

## 本周学习目标

为正确性、相关性、完整性、一致性和依据充分性选择合适指标，并理解模型评审的局限。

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

1. **Exact and semantic matching** — Exact match is suitable for constrained outputs; semantic similarity can help but may reward fluent answers that are factually wrong.
2. **Task-specific metrics** — Use classification precision/recall/F1, extraction field accuracy, answer correctness, or ranking metrics according to task.
3. **LLM-as-a-judge** — A judge model can apply a rubric at scale, but may show position, verbosity, style, and self-preference biases.
4. **Pairwise evaluation** — Compare two outputs against the same criteria; randomize order and allow ties to reduce position effects.
5. **Calibration** — Compare automated scores with human labels; inspect false positives/negatives and revise rubric or judge prompt.
6. **Metric triangulation** — Combine deterministic checks, model-based judgments, human review, and qualitative error analysis.

## 引导式实践

Implement a baseline evaluator for the Week 14 dataset. Add deterministic checks for required facts/format and a rubric-based judge prompt for qualitative dimensions. Manually audit a sample.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Choose at least three metrics and explain the question each answers.
2. Implement one deterministic metric in Python.
3. Draft a judge prompt with explicit scoring anchors and evidence requirements.
4. Compare judge scores with human scores on 10–15 cases and document disagreement.

## 验证与自测

The evaluator must produce per-case scores and an aggregate summary. Validate score ranges, handle missing outputs, and include at least five manually inspected disagreements or edge cases.

## 本周交付成果

A metric specification, baseline evaluation script, per-case result file, and short metric-validity report.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [OpenAI Evals](https://platform.openai.com/docs/guides/evals)
- [DeepEval Documentation](https://docs.confident-ai.com/)
- [HELM Benchmark](https://crfm.stanford.edu/helm/)

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-15" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
