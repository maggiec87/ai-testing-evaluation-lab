# 第 7 周：测试设计技术与测试用例编写

**建议用时：6 天，每天约 2 小时。** **前置课程：第 6 周及之前的课程。**

## 本周学习目标

将需求转化为测试条件和测试用例，掌握等价类、边界值、判定表和状态迁移等方法。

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

1. **Test basis and test condition** — A test basis is the information used to derive tests. A test condition is a testable aspect of that basis.
2. **Test case structure** — Include ID, objective, preconditions, data, steps, expected result, priority, and traceability to a requirement.
3. **Equivalence partitioning** — Divide inputs into groups expected to behave similarly; select representative values from valid and invalid partitions.
4. **Boundary value analysis** — Test edges of ranges because defects often occur at limits. For an inclusive 1–32 character field, examine 0, 1, 2, 31, 32, and 33.
5. **Decision tables** — Represent combinations of conditions and resulting actions; useful for permissions, feature flags, and configuration dependencies.
6. **State transition testing** — Model states, events, guards, and outcomes for workflows such as rebooting, pairing, or firmware updates.

## 引导式实践

Design tests for a device-name field: required, 1–32 characters, trim outer spaces, reject unsupported characters, and show save confirmation. Then model a firmware update state flow.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Identify valid and invalid equivalence partitions for the name field.
2. Create boundary tests around minimum and maximum lengths.
3. Build a decision table for admin/user permissions and configuration actions.
4. Draw a state transition model for firmware update: idle, downloading, verifying, installing, rebooting, success, failure.

## 验证与自测

Review each test for one clear objective, reproducible data, unambiguous expected results, and requirement traceability. Coverage check: positive, negative, boundary, combination, and state-transition cases.

## 本周交付成果

At least 20 test cases in CSV or Markdown, a decision table, and one state-transition diagram.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [ISTQB CTFL syllabus](https://istqb.org/certifications/certified-tester-foundation-level/)
- [ISTQB Glossary](https://glossary.istqb.org/)

<section class="course-quiz" data-week="7" data-stage="2" data-stage-weeks="6,7,8" data-pass-score="4" data-incomplete-message="请完成全部 {total} 道题。已答：{answered}。" data-fail-message="未通过：{score}/{total}。至少答对 {required} 题，请复习后重试。" data-already-message="本周测验已通过（此浏览器记录）。" data-complete-message="通过：{score}/{total}。第 {week} 周已完成。" data-stage-complete-message="恭喜！已完成阶段：软件测试基础"><h2>本周自动测验</h2><p>共 5 道选择题，至少答对 4 道通过。通关状态保存在当前浏览器。</p><div class="quiz-question" data-answer="a" data-correct-text="正确" data-incorrect-text="不正确，正确答案"><p>1. What does equivalence partitioning do?</p><label class="quiz-option"><input type="radio" name="course-w7-zh-q1" value="a"> Groups inputs expected to behave similarly</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q1" value="b"> Tests every possible input</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q1" value="c"> Checks only visual layout</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="正确" data-incorrect-text="不正确，正确答案"><p>2. For an accepted range 10–20, which is a boundary value?</p><label class="quiz-option"><input type="radio" name="course-w7-zh-q2" value="a"> 9, 10, 20, and 21</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q2" value="b"> 1, 5, 15, and 30</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q2" value="c"> Only 15</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="正确" data-incorrect-text="不正确，正确答案"><p>3. When is a decision table useful?</p><label class="quiz-option"><input type="radio" name="course-w7-zh-q3" value="a"> When outcomes depend on combinations of conditions</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q3" value="b"> When testing a color palette</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q3" value="c"> When measuring response time only</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="正确" data-incorrect-text="不正确，正确答案"><p>4. What is a negative test?</p><label class="quiz-option"><input type="radio" name="course-w7-zh-q4" value="a"> A test using invalid or unexpected input</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q4" value="b"> A test with no assertion</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q4" value="c"> A test that always passes</label><p class="quiz-result" aria-live="polite"></p></div><div class="quiz-question" data-answer="a" data-correct-text="正确" data-incorrect-text="不正确，正确答案"><p>5. Why include boundary tests?</p><label class="quiz-option"><input type="radio" name="course-w7-zh-q5" value="a"> Defects often occur at limits and transitions</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q5" value="b"> They replace all other test types</label><label class="quiz-option"><input type="radio" name="course-w7-zh-q5" value="c"> They guarantee zero defects</label><p class="quiz-result" aria-live="polite"></p></div><button type="button" class="quiz-check">检查答案</button><p class="quiz-feedback" aria-live="polite"></p></section>

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-07" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
