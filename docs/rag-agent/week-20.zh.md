# 第 20 周：AI Agent、工具调用、状态与工作流测试

**建议用时：6 天，每天约 2 小时。** 前置要求：完成前一阶段课程。

## 本周目标

理解 Agent 执行循环，测试工具选择、参数、状态迁移、重试、交接和任务完成。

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

1. Agent 循环：接收输入、选择动作、调用工具、检查结果，然后继续或停止。
2. 工具契约：名称、描述、输入结构、权限、副作用和错误行为。
3. 状态与记忆：区分轮次状态、任务状态和持久记忆。
4. 编排模式：比较单 Agent、路由、规划/执行和多 Agent。
5. 重试与幂等性：防止重试导致重复副作用。
6. 交接与停止：测试升级处理、审批、超时和最大步骤限制。

## 引导式实践

使用三个只读模拟工具构建 Agent；测试工具选择、无效参数、工具错误、重试和终止；任何写操作都必须模拟审批。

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

Agent 工作流图、工具契约测试、执行轨迹示例和成功/失败测试矩阵。

## 通关标准

- 能够用自己的话解释核心概念。
- 完成独立练习并保存可检查的证据。
- 运行验证并修复失败项，或记录尚未解决的原因。
- 能够讲解交付成果、测试局限和下一步改进。

## 权威学习资源

- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
- [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview)
- [Anthropic Tool Use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview)

## 本周学习笔记

记录概念、代码片段、问题和复习要点。笔记保存在当前浏览器，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-20" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
