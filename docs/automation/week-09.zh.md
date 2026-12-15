# 第 9 周：pytest 基础：断言、Fixture 与参数化

**建议用时：6 天，每天约 2 小时。** **前置课程：第 8 周及之前的课程。**

## 本周学习目标

使用 pytest 的测试发现、断言、Fixture、参数化和清晰的失败信息，构建可维护的 Python 测试套件。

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

1. **Test discovery** — pytest discovers files named test_*.py or *_test.py and functions named test_* by default.
2. **Assertions** — Use assert to express expected behavior. Prefer checking observable outcomes over internal implementation details.
3. **Fixtures** — Fixtures provide reusable setup and data; scope controls how often they are created and destroyed.
4. **Parametrization** — Run the same test logic against multiple input/output pairs to cover partitions and boundaries.
5. **Isolation** — Tests should not depend on execution order or shared mutable state. Use temporary paths and deterministic data.
6. **Failure diagnosis** — Read the assertion diff, traceback, failing test name, and captured output; reproduce before changing code.

## 引导式实践

Build a test suite for helper functions that validate device names and classify HTTP status codes. Add fixtures for sample records and parametrized valid/invalid cases.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Create at least 10 tests covering normal, invalid, and boundary inputs.
2. Use one fixture to provide test data and one parametrized test.
3. Add a test that uses tmp_path to write and read a temporary file.
4. Intentionally break an expected value, inspect the failure, then restore it.

## 验证与自测

Run `python -m pytest -v`. All tests must pass independently and in a full-suite run. Add one negative test and explain why it would catch a regression.

## 本周交付成果

A small pytest project with tests, fixtures, parametrized cases, and a README showing how to run it.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [pytest Getting Started](https://docs.pytest.org/en/stable/getting-started.html)
- [pytest Fixtures](https://docs.pytest.org/en/stable/how-to/fixtures.html)
- [pytest Parametrize](https://docs.pytest.org/en/stable/how-to/parametrize.html)

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-09" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
