# 权威学习资源

本页面优先收录官方文档、行业标准组织和一手技术资料。课程负责安排学习顺序，权威资料用于核实细节和深入学习。

不要一次性阅读所有资源。先阅读当前周课程中对应的资料。大部分文档可以免费阅读，认证考试或部分托管服务可能收费。

## 1. Python 与编程基础

| 资源 | 价值 | 使用阶段 |
|---|---|---|
| [Python 官方教程](https://docs.python.org/3/tutorial/) | 官方语言教程，涵盖语法、数据结构、函数、文件、异常和模块 | 第 1–5 周 |
| [Python 标准库参考](https://docs.python.org/3/library/) | 标准库模块的官方参考 | 按需查阅 |
| [Python Packaging User Guide](https://packaging.python.org/en/latest/) | 虚拟环境、依赖和包管理指南 | 环境配置 |
| [Pro Git](https://git-scm.com/book/en/v2) | Git 概念和工作流程 | Git 基础 |

官方 Python 教程对初学者可能较难。建议先读本站对应课程，再查阅官方教程的相关章节。

## 2. 软件测试与质量

| 资源 | 价值 | 使用阶段 |
|---|---|---|
| [ISTQB Foundation Level](https://istqb.org/certifications/certified-tester-foundation-level/) | 测试基础、测试活动、测试设计和缺陷管理的标准化大纲 | 第 6–8 周 |
| [ISTQB Glossary](https://glossary.istqb.org/) | 测试术语参考 | 全阶段 |
| [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/) | Web 应用安全测试指南 | 安全测试 |
| [OWASP API Security Project](https://owasp.org/www-project-api-security/) | API 常见安全风险 | API 测试 |

ISTQB 适合用来建立测试知识体系和术语基础，但不能替代真实的测试设计和执行练习。

## 3. API、浏览器与自动化测试

| 资源 | 价值 | 使用阶段 |
|---|---|---|
| [pytest 官方文档](https://docs.pytest.org/en/stable/) | 测试、断言、fixture 和参数化 | 第 9–10 周 |
| [Requests 官方文档](https://requests.readthedocs.io/en/latest/) | Python HTTP 客户端 | 第 10 周 |
| [Playwright for Python](https://playwright.dev/python/docs/intro) | 浏览器自动化官方指南 | 第 11–12 周 |
| [Postman Learning Center](https://learning.postman.com/) | API 概念、请求和工作流 | API 基础 |
| [MDN HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview) | HTTP 请求和响应参考 | 第 10 周 |
| [GitHub Actions](https://docs.github.com/en/actions) | CI 工作流官方文档 | 第 12 周 |

## 4. LLM 评估与 AI 质量

| 资源 | 价值 | 使用阶段 |
|---|---|---|
| [OpenAI Evals 指南](https://platform.openai.com/docs/guides/evals) | 评估数据集、评分器和迭代评估 | 第 13–16 周 |
| [Anthropic：定义成功标准并构建评估](https://docs.anthropic.com/en/docs/test-and-evaluate/define-success) | 定义成功标准和评估案例的实践指导 | 第 14–16 周 |
| [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) | 可信 AI 的风险管理、测量和治理框架 | AI 质量与风险 |
| [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) | LLM 应用安全风险 | 安全测试 |

LLM 质量是多维度的。单一分数不能证明应用正确、安全或可靠。应结合自动化指标、人工评审、对抗性测试和应用自身的验收标准。

## 5. RAG 与 Agent 评估工具

| 资源 | 价值 | 使用阶段 |
|---|---|---|
| [Ragas 文档](https://docs.ragas.io/) | RAG 系统和 LLM 应用评估指标 | 第 18–19 周 |
| [DeepEval 文档](https://docs.confident-ai.com/) | LLM 评估框架、指标和测试流程 | 第 15–21 周 |
| [LangSmith Evaluation](https://docs.smith.langchain.com/evaluation) | 数据集评估和 Trace 工作流 | RAG 与 Agent 项目 |

这些是工具，不是普遍适用的质量标准。使用框架前，应先理解评估问题和指标假设。

## 6. 推荐阅读顺序

1. Python 官方教程：只读当前阶段对应章节。
2. ISTQB Foundation 大纲：测试基础和测试设计。
3. MDN HTTP、Requests 和 Postman。
4. pytest 和 Playwright 官方文档。
5. OpenAI 与 Anthropic 的评估指南。
6. NIST AI RMF 和 OWASP LLM 安全指南。
7. 开始项目实战时再学习 Ragas、DeepEval 和 LangSmith。

优先使用最新官方文档，而不是过时教程或转载代码。采用某个工具或指标前，先确认版本、前提条件和局限。
