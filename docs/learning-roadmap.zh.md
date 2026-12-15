# 24 周学习路线

**建议投入：** 每天约 2 小时，每周 6 天。这是一个高强度学习目标，不是就业保证。未通过阶段检查时，应先补足练习。

## 第一阶段：Python 基础（第 1–5 周）

| 周次 | 内容 | 产出 |
|---|---|---|
| 1 | [环境、变量、数据类型、输入输出](python/week-01.md) | 小型 Python 脚本 |
| 2 | [条件判断和循环](python/week-02.md) | 输入验证练习 |
| 3 | [列表、字典、字符串、集合](python/week-03.md) | 数据处理练习 |
| 4 | [函数、模块、导入](python/week-04.md) | 可复用函数 |
| 5 | [文件、JSON、异常、HTTP、Git](python/week-05.md) | JSON 读写和简单 API 请求 |

**通关标准：** 能够解释并修改自己的 Python 代码，使用函数、集合、文件和异常完成一个小练习。

[进入 Python 五周完整课程](python/index.md)

## 第二阶段：软件测试基础（第 6–8 周）

| 周次 | 内容 | 产出 |
|---|---|---|
| 6 | [QA 与测试、测试级别和类型、SDLC/STLC](testing/week-06.md) | 测试策略笔记 |
| 7 | [测试设计、等价类、边界值、决策表](testing/week-07.md) | 功能测试用例 |
| 8 | [缺陷报告、严重程度与优先级、SQL、API 概念](testing/week-08.md) | 缺陷报告和 SQL 练习 |

**通关标准：** 能够编写包含前置条件、步骤、预期结果和证据的测试用例，并解释每个测试的价值。

## 第三阶段：API 与 Web 自动化（第 9–12 周）

| 周次 | 内容 | 产出 |
|---|---|---|
| 9 | [pytest、断言、fixture、参数化](automation/week-09.md) | pytest 测试套件 |
| 10 | [HTTP 方法、状态码、Headers、JSON、requests](automation/week-10.md) | API 测试集合 |
| 11 | [Playwright 与浏览器断言](automation/week-11.md) | 浏览器冒烟测试 |
| 12 | [Page Object Model、测试数据、GitHub Actions](automation/week-12.md) | 自动化 CI 流程 |

**通关标准：** 能够在本地和 GitHub Actions 中运行自动化测试，并证明测试能够发现故意引入的错误。

## 第四阶段：LLM 评估（第 13–16 周）

| 周次 | 内容 | 产出 |
|---|---|---|
| 13 | [LLM 基础、Prompt、Token、上下文和常见错误](llm-evaluation/week-13.md) | LLM 测试笔记 |
| 14 | [评估数据集、参考答案、评分规则、人工评审](llm-evaluation/week-14.md) | 版本化评估数据集 |
| 15 | [相关性、正确性、忠实度、幻觉、一致性](llm-evaluation/week-15.md) | 指标定义和基线结果 |
| 16 | [安全、拒答、鲁棒性、延迟和成本](llm-evaluation/week-16.md) | 第一份 LLM 评估报告 |

**通关标准：** 能够重复运行同一数据集，保存原始输出，并解释指标局限和模型裁判的风险。

## 第五阶段：RAG 与 Agent 评估（第 17–21 周）

| 周次 | 内容 | 产出 |
|---|---|---|
| 17 | [RAG 流程和故障点](rag-agent/week-17.md) | RAG 测试计划 |
| 18 | [Precision@K、Recall@K、MRR](rag-agent/week-18.md) | 检索评估脚本 |
| 19 | [答案依据、相关性、引用和无答案处理](rag-agent/week-19.md) | RAG 评估报告 |
| 20 | [Agent 工作流、工具调用、状态、重试和交接](rag-agent/week-20.md) | Agent 测试场景 |
| 21 | [任务完成、工具正确性、安全和鲁棒性](rag-agent/week-21.md) | Agent 评估报告 |

**通关标准：** 能够区分故障来自检索、生成、流程编排还是工具，并通过 Trace 和测试证据支持判断。

## 第六阶段：作品集与求职（第 22–24 周）

| 周次 | 内容 | 产出 |
|---|---|---|
| 22 | [完善 API 自动化项目](portfolio/week-22.md) | 可复现的项目说明和测试报告 |
| 23 | [完善 LLM/RAG 评估项目](portfolio/week-23.md) | 数据集、指标、结果和局限 |
| 24 | [简历、面试和求职](portfolio/week-24.md) | 作品集总览和面试笔记 |

## 作品集项目

1. **API 自动化测试套件**：pytest、requests、正反向测试、报告和 CI。
2. **LLM 评估框架**：数据集、评估标准、重复评分和错误分析。
3. **RAG 评估工作台**：检索指标、答案依据、引用检查和无答案测试。
4. **Agent 评估**：任务完成、工具正确性、Trace 分析和异常恢复。

可以使用网络设备说明书作为 RAG 评估领域：检查答案是否有原文依据、引用是否指向正确段落，以及资料中没有答案时系统是否会明确说明。

[查看作品集项目验收标准](projects/index.md)

## 每周学习节奏

- 25 分钟：理论和概念笔记。
- 20 分钟：引导示例。
- 55 分钟：独立练习。
- 10 分钟：调试和证据记录。
- 10 分钟：复习并提交 Git。

## 求职策略

从第 12 周左右开始，关注 QA Automation Engineer、AI QA Engineer、LLM Application Tester 和 AI Evaluation 等岗位的真实招聘要求。初期可以考虑 Python 自动化测试或 AI 应用 QA，作为进入 AI 评估方向的过渡。

**说明：** 24 周是一个有挑战性的基础建设周期。进入 AI Evaluation 岗位可能需要更长时间、更深入的编码练习和面试准备。应以实际技能和项目证据判断进度，而不是只看日历。
