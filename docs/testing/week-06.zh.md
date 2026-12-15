# 第 6 周：软件测试基础、质量保证与开发测试流程

**建议用时：6 天，每天约 2 小时。** **前置课程：Python 第 1–5 周。**

## 本周学习目标

理解测试的目的，区分质量保证、测试与调试，并说明测试如何融入软件交付流程。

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

1. **Quality vocabulary** — Quality is the degree to which a product meets stated and implied needs. QA is process-oriented prevention; testing is product-oriented evaluation; debugging locates and fixes causes.
2. **SDLC and STLC** — Map requirements, design, implementation, testing, release, and maintenance. Testing activities include planning, analysis, design, implementation, execution, and completion.
3. **Test levels** — Unit/component, integration, system, and acceptance testing answer different questions and run at different scopes.
4. **Test types** — Functional testing checks behavior; non-functional testing examines qualities such as performance, usability, compatibility, reliability, and security.
5. **Static vs dynamic testing** — Reviews and static analysis examine work products without running the software; dynamic testing executes the software.
6. **Risk-based testing** — Prioritize by likelihood and impact. Critical user journeys, security-sensitive behavior, and high-change areas deserve stronger coverage.

## 引导式实践

Create a one-page test strategy for a fictional router web interface. Identify users, key features, test scope, exclusions, environments, risks, entry/exit criteria, and evidence to retain.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Draw a simple SDLC flow and mark where testing activities occur.
2. Classify 15 sample checks as functional/non-functional and static/dynamic.
3. Create a risk table with probability, impact, mitigation, and test priority.
4. Write a short test strategy for login, Wi-Fi configuration, and firmware upgrade.

## 验证与自测

No code framework is required this week. Peer-review the strategy against a checklist: scope, risks, test levels, test types, environment, data, entry/exit criteria, and reporting are all present. Explain one high-risk scenario and its evidence.

## 本周交付成果

A test strategy (1–2 pages), risk register with at least 8 risks, and a test-level/type classification sheet.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [ISTQB CTFL syllabus](https://istqb.org/certifications/certified-tester-foundation-level/)
- [ISTQB Glossary](https://glossary.istqb.org/)
- [Google Engineering Practices: Code Review](https://google.github.io/eng-practices/review/)

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-06" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
