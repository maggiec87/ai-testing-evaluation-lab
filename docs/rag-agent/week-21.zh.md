# 第 21 周：Agent 评估：任务成功率、工具准确性、安全性与韧性

**建议用时：6 天，每天约 2 小时。** 前置要求：完成前一阶段课程。

## 本周目标

通过任务成功、工具正确性、策略遵循、故障恢复和可重复性评估 Agent。

## 六天学习安排

| 学习日 | 学习重点 | 学习证据 |
|---|---|---|
| 第 1 天 | 学习核心概念并整理术语 | 概念笔记 |
| 第 2 天 | 阅读示例并手动推演 | 推演记录 |
| 第 3 天 | 完成引导实验并保存证据 | 代码/截图/日志 |
| 第 4 天 | 完成独立练习第一部分 | 练习结果 |
| 第 5 天 | 完成独立练习第二部分并加入边界场景 | 边界用例 |
| 第 6 天 | 运行检查、复盘并整理交付成果 | 测试结果与总结 |

## 核心知识

1. 任务成功：定义可观察的完成条件，不能只看最终回复是否流畅。
2. 工具正确性：检查工具选择、参数、结果理解和副作用。
3. 执行轨迹评估：检查中间步骤和轨迹，而不只是最终答案。
4. 安全性：测试最小权限、审批、数据边界和注入防护。
5. 韧性：注入工具错误、延迟、部分结果和冲突观察。
6. 可重复性与成本：记录结果波动、步骤数、工具调用、延迟和成本。

## 引导式实践

创建 10 个任务基准，明确成功标准和允许使用的工具；重复运行任务，注入至少 3 种工具故障，并要求模拟破坏性操作经过审批。

建议按以下顺序完成：

1. 明确测试对象、输入、预期结果和风险。
2. 先完成最小可运行版本，再逐步增加边界和异常场景。
3. 保留原始输入、输出、日志和运行配置，确保可复现。
4. 分析失败原因，不要只修改断言让测试通过。

## 独立练习

1. 将本周概念应用到一个真实或模拟的产品场景。
2. 至少完成 3 个正向、负向或边界测试。
3. 记录一个失败案例，并写出根因假设和验证步骤。
4. 将代码、数据或测试结果整理到 Git 仓库。

## 验证与自测

检查成果是否可复现、输入和预期结果是否明确、失败是否有证据支持。涉及代码时，为正常、异常和边界输入编写 pytest 测试；涉及模型评估时，保存原始输出、模型配置和数据集版本。

## 本周交付成果

Agent 基准、基于轨迹的评分表、安全报告和至少 5 个失败案例的根因分析。

## 通关标准

- 能够用自己的话解释核心概念。
- 完成独立练习并保存可检查的证据。
- 运行验证并修复失败项，或记录尚未解决的原因。
- 能够讲解交付成果、测试局限和下一步改进。

## 权威学习资源

- [OpenAI Agents Tracing](https://openai.github.io/openai-agents-python/tracing/)
- [LangSmith Evaluation](https://docs.smith.langchain.com/evaluation)
- [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/)

## 本周学习笔记

记录概念、代码片段、问题和复习要点。笔记保存在当前浏览器，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-21" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
