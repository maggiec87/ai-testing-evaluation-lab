# 第 11 周：使用 Playwright for Python 进行浏览器自动化

**建议用时：6 天，每天约 2 小时。** **前置课程：第 10 周及之前的课程。**

## 本周学习目标

使用定位器、断言、页面导航、表单操作、等待、截图和 Trace 检查，自动化可靠的浏览器流程。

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

1. **Browser automation model** — A browser launches a context and page. Contexts isolate cookies, storage, and sessions.
2. **Locators** — Prefer role, label, text, and test-id locators over brittle CSS/XPath selectors.
3. **Auto-waiting and assertions** — Playwright waits for actionability and provides retrying assertions; avoid fixed sleeps unless there is a specific reason.
4. **User journeys** — Model workflows as a user would: navigate, authenticate, change settings, save, and verify visible results.
5. **Test isolation** — Use fresh contexts and deterministic data; clean up created records when appropriate.
6. **Debugging** — Capture screenshots, video, and traces; inspect failed actions and network events.

## 引导式实践

Automate a safe public demo application or local test page. Cover navigation, form validation, successful submission, and a negative scenario.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Install Playwright and browser binaries in a virtual environment.
2. Write a smoke test that checks page title and a primary navigation element.
3. Automate a form using accessible locators and verify inline validation.
4. Capture a screenshot on failure and inspect a Playwright trace.

## 验证与自测

Run tests headlessly and headed. Tests should not rely on arbitrary sleeps, should use resilient locators, and should produce actionable failure artifacts.

## 本周交付成果

A Playwright smoke-test suite with at least 4 user journeys, screenshots or traces, and setup instructions.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [Playwright Python Introduction](https://playwright.dev/python/docs/intro)
- [Playwright Locators](https://playwright.dev/python/docs/locators)
- [Playwright Assertions](https://playwright.dev/python/docs/test-assertions)

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-11" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
