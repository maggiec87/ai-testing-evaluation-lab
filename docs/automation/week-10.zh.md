# 第 10 周：使用 requests 进行 HTTP 与 REST API 测试

**建议用时：6 天，每天约 2 小时。** **前置课程：第 9 周及之前的课程。**

## 本周学习目标

理解 HTTP 语义，并自动检查 API 的状态码、响应头、JSON 内容、错误响应和响应时间。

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

1. **HTTP request/response** — A request has method, URL, headers, and optional body. A response has status, headers, and optional body.
2. **Methods and semantics** — GET retrieves, POST submits/creates, PUT replaces, PATCH partially updates, and DELETE removes resources; verify the actual API contract.
3. **Status code families** — 2xx indicates success, 3xx redirection, 4xx client-side issue, and 5xx server-side failure; exact codes matter.
4. **JSON contracts** — Validate required keys, types, allowed values, nested structures, and behavior when fields are absent or null.
5. **Authentication and headers** — Test required authorization, content type, accept headers, and safe handling of invalid credentials.
6. **Negative and resilience tests** — Test malformed payloads, missing fields, unsupported methods, timeouts, and server errors without overloading services.

## 引导式实践

Use a public practice API or a local mock API. Write requests-based tests for GET list/detail, POST creation, invalid input, missing resource, and response schema. Never send destructive requests to a real service without permission.

### 建议操作步骤

1. 先明确输入、预期结果和风险，不要急着写代码。
2. 将任务拆成小步骤，每完成一步就记录观察结果。
3. 保留原始输入、输出、截图或日志，确保结果可复现。
4. 至少尝试一个失败场景，并分析失败发生在哪一层。

## 独立练习

1. Create a reusable API client helper with a base URL and timeout.
2. Assert status code, content type, JSON keys, and one business rule.
3. Test missing/invalid parameters and a non-existent resource.
4. Capture elapsed time and explain why one timing sample is not a performance benchmark.

## 验证与自测

Tests must use explicit timeouts, avoid hard-coded secrets, validate both status and response content, and produce useful assertion messages. Mark tests that depend on external network availability.

## 本周交付成果

A requests + pytest API test suite, sample environment configuration, and an API test report with pass/fail evidence.

## 通关标准

满足以下条件后再进入下一周：

- 能够用自己的话解释本周核心概念，而不是只记住术语。
- 完成所有独立练习，并保留代码、用例或分析证据。
- 验证结果符合本周要求；失败项已修复或明确记录原因。
- 能够展示本周交付成果，并说明至少一个局限或改进点。

## 权威学习资源

- [Requests Quickstart](https://requests.readthedocs.io/en/latest/user/quickstart/)
- [MDN HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [Postman API Testing](https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts/)

## 本周学习笔记

记录概念、代码、问题和复习要点。笔记保存在当前浏览器中，可导出为 Markdown。

<div class="course-notes" data-course-notes="week-10" markdown="1">
  <textarea class="course-notes-input" rows="10" placeholder="在这里记录本周笔记……" aria-label="本周学习笔记"></textarea>
  <div class="course-notes-actions">
    <button type="button" class="course-notes-save">保存笔记</button>
    <button type="button" class="course-notes-export">导出 Markdown</button>
    <button type="button" class="course-notes-clear">清空笔记</button>
    <span class="course-notes-status" aria-live="polite"></span>
  </div>
</div>
