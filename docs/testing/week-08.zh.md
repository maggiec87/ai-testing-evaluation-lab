# 第 8 周：缺陷报告、探索性测试、SQL 与 API 基础

**建议用时：6 天，每天约 2 小时。** **前置课程：第 7 周及之前的课程。**

## 本周学习目标

编写可复现的缺陷报告，区分严重程度与优先级，开展有目标的探索性测试，并理解基础 SQL 和 API 概念。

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

1. **Defect lifecycle** — A defect moves through states such as new, triaged, assigned, fixed, retested, and closed; actual workflows vary by team.
2. **Severity vs priority** — Severity describes impact; priority describes urgency/order of fixing. A cosmetic issue can be high priority before a major launch.
3. **Good bug report** — Use a concise title, environment/build, preconditions, exact steps, expected/actual results, reproducibility, and screenshots/logs.
4. **Exploratory testing** — Simultaneously learn, design, and execute tests. Use a charter, time box, notes, and debrief rather than random clicking.
5. **SQL essentials** — Understand tables, rows, columns, primary keys, SELECT, WHERE, ORDER BY, COUNT, and simple JOINs.
6. **API essentials** — An API exposes operations; HTTP requests carry method, URL, headers, and optional body; responses include status, headers, and body.

## 引导式实践

Use a sample configuration application. Execute a 30-minute exploratory charter, then write two bug reports. Use SQLite or an online SQL sandbox to query a small device inventory table.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Write one high-severity and one low-severity defect; justify their priorities separately.
2. Run an exploratory session for saving a network configuration and record observations.
3. Write SELECT queries with WHERE, ORDER BY, COUNT, and a simple JOIN.
4. Label the parts of a sample GET and POST HTTP exchange.

## 验证与自测

A reviewer must reproduce each defect from the report without asking for missing steps. SQL queries must return the expected rows on a supplied sample dataset. Explain the difference between API status and business success.

## 本周交付成果

Two complete bug reports, one exploratory test charter and debrief, and a SQL query file with at least 8 queries.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [SQLite Tutorial](https://www.sqlitetutorial.net/)
- [MDN: An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [Postman Learning Center](https://learning.postman.com/)

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-08" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
