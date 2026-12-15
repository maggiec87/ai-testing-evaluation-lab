# 第 18 周：检索评估：Precision、Recall、MRR 与排序质量

**建议用时：6 天，每天约 2 小时。** 前置要求：完成前一阶段课程。

## 本周目标

使用相关性标注评估检索器，实现 precision@k、recall@k、MRR 和排序对比。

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

1. 相关性标注：一致地定义相关文档/分块 ID 和分级相关程度。
2. Precision@k：前 k 条结果中的相关比例，适用于无关上下文代价较高的场景。
3. Recall@k：检出的相关内容占全部已知相关内容的比例，适用于漏检代价较高的场景。
4. MRR：奖励相关结果出现在排序前列。
5. nDCG：支持分级相关性和位置敏感的排序质量评估。
6. 切片分析：按查询类型、语言、文档类型、新鲜度和难度比较指标。

## 引导式实践

构建包含 20 个查询及相关分块 ID 的检索基准；实现 precision@k、recall@k 和 MRR；测试空结果、无相关结果和排名变化；分析至少 5 个漏检。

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

带标注的检索数据集、经过测试的指标实现、对比表和错误分析。

## 通关标准

- 能够用自己的话解释核心概念。
- 完成独立练习并保存可检查的证据。
- 运行验证并修复失败项，或记录尚未解决的原因。
- 能够讲解交付成果、测试局限和下一步改进。

## 权威学习资源

- [Ragas Metrics](https://docs.ragas.io/en/stable/concepts/metrics/)
- [BEIR Benchmark](https://github.com/beir-cellar/beir)
- [Sentence Transformers Semantic Search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html)

## 本周学习笔记

记录概念、代码片段、问题和复习要点。笔记保存在当前浏览器，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-18" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
