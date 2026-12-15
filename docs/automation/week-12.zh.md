# 第 12 周：可维护的自动化测试、Page Object 与 GitHub Actions CI

**建议用时：6 天，每天约 2 小时。** **前置课程：第 11 周及之前的课程。**

## 本周学习目标

组织可复用测试，管理测试数据与配置，在 CI 中运行检查，并解读自动化流水线结果。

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

1. **Test architecture** — Separate test intent, page/API helpers, test data, configuration, and reporting.
2. **Page Object Model** — Encapsulate page locators and user actions; keep assertions and business intent visible in tests.
3. **Configuration and secrets** — Use environment variables and CI secrets; never commit credentials or production tokens.
4. **Test selection** — Separate smoke, regression, integration, and slow tests with markers or naming conventions.
5. **Continuous integration** — A workflow checks out code, sets up Python, installs dependencies, runs tests, and uploads useful artifacts.
6. **Flaky tests** — Track intermittent failures, isolate timing/data/environment causes, and fix root causes rather than blindly retrying.

## 引导式实践

Create a GitHub Actions workflow that installs dependencies and runs pytest on pushes and pull requests. Add a small browser or API test group and publish failure artifacts where practical.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Refactor repeated browser actions into a page object or helper module.
2. Move base URLs and credentials into environment variables.
3. Add test markers for smoke and regression tests.
4. Introduce one deliberate failing test and confirm CI blocks the check.

## 验证与自测

A clean checkout must reproduce the test run. CI must fail on a failed test, avoid exposing secrets, and show the test command and result in logs.

## 本周交付成果

A repository with structured tests, CI workflow, README badge or run link, and a short reliability note.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [GitHub Actions Python](https://docs.github.com/en/actions/automating-builds-and-tests/building-and-testing-python)
- [Playwright Best Practices](https://playwright.dev/python/docs/best-practices)
- [pytest Configuration](https://docs.pytest.org/en/stable/reference/customize.html)

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-12" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
