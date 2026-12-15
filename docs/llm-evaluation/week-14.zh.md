# 第 14 周：评估数据集、测试用例、评分标准与人工评审

**建议用时：6 天，每天约 2 小时。** **前置课程：第 13 周及之前的课程。**

## 本周学习目标

构建高质量评估数据集，包含代表性样本、参考答案、评分标准、元数据和一致的人工评审流程。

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

1. **Dataset design** — Sample real user intents and risk areas; include common, edge, ambiguous, adversarial, and unanswerable cases.
2. **Golden/reference answers** — A reference can be an exact answer, key facts, acceptable answer range, or evidence sources depending on task.
3. **Rubric design** — Define dimensions, scoring scale, observable criteria, and examples for each score. Avoid vague adjectives.
4. **Annotation guidelines** — Document how reviewers handle partial correctness, missing evidence, ambiguity, and disagreement.
5. **Dataset versioning** — Store stable case IDs, source, category, expected behavior, labels, and version history.
6. **Sampling and representativeness** — Track category distribution and known gaps; avoid evaluating only easy examples.

## 引导式实践

Build a 30-case dataset for a documentation QA assistant. Include answerable, unanswerable, multi-step, ambiguous, version-specific, and safety-sensitive questions. Add expected facts and source passages.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Create a JSONL or CSV schema with case_id, query, category, reference, evidence, and risk.
2. Write a 1–5 rubric for correctness and evidence support.
3. Have two reviewers independently score at least 10 cases and compare disagreement.
4. Revise ambiguous cases and document dataset version 1.1.

## 验证与自测

Validate every record against a schema; IDs must be unique, required fields present, categories valid, and references traceable. Calculate reviewer agreement descriptively and inspect disagreements.

## 本周交付成果

A versioned evaluation dataset with at least 30 cases, annotation guide, rubric, and reviewer calibration notes.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [OpenAI Evals](https://platform.openai.com/docs/guides/evals)
- [Anthropic Evaluation Guide](https://docs.anthropic.com/en/docs/test-and-evaluate/define-success)
- [NIST AI RMF Playbook](https://airc.nist.gov/airmf-resources/playbook/)

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-14" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
