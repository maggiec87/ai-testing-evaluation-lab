# 第 16 周：LLM 安全性、鲁棒性、回归、延迟与成本评估

**建议用时：6 天，每天约 2 小时。** 前置要求：完成前一阶段课程。

## 本周目标

通过风险场景测试提示词注入、拒绝行为、鲁棒性、回归、延迟和成本。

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

1. 安全策略：将允许、禁止和边界场景转化为可验证的预期行为。
2. 提示词注入：测试覆盖系统指令、操纵检索内容或工具行为的尝试。
3. 拒绝质量：同时识别不安全地遵从请求和不必要的过度拒绝。
4. 鲁棒性：改变措辞、错别字、语言、上下文长度和输入格式。
5. 回归：提示词、模型、检索或代码变更后，使用固定数据集重新测试。
6. 性能与成本：在明确记录的负载下测量延迟分布及 Token/成本估算。

## 引导式实践

创建至少 12 个安全和鲁棒性用例；在沙箱中测试直接与间接注入；比较提示词变更前后的输出；测量 p50/p95 延迟并估算每 100 次请求的成本。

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

安全与鲁棒性测试集、回归对比、延迟/成本摘要和风险优先级报告。

## 通关标准

- 能够用自己的话解释核心概念。
- 完成独立练习并保存可检查的证据。
- 运行验证并修复失败项，或记录尚未解决的原因。
- 能够讲解交付成果、测试局限和下一步改进。

## 权威学习资源

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework)
- [OpenAI Safety Best Practices](https://platform.openai.com/docs/guides/safety-best-practices)

## 本周学习笔记

记录概念、代码片段、问题和复习要点。笔记保存在当前浏览器，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-16" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
