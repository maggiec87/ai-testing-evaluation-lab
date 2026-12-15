# 第 5 周：文件、JSON、异常与 HTTP 基础

**建议用时：** 6 次学习，每次约 2 小时。**前置要求：** 第 1–4 周。

## 本周目标

读写文件、序列化和解析 JSON、处理常见异常、理解 HTTP 请求与响应结构，并发起一次基础 API 请求。

## 学习安排

| 学习日 | 理论内容 | 实践成果 |
|---|---|---|
| 第 1 天 | 文件路径与文本文件 | 写入并读取文本文件 |
| 第 2 天 | JSON 序列化与解析 | 保存并重新读取字典 |
| 第 3 天 | 异常处理 | 处理无效数字输入 |
| 第 4 天 | HTTP 请求与响应 | 识别请求和响应组成 |
| 第 5 天 | Requests 与练习 API | 记录响应信息 |
| 第 6 天 | 文件和错误测试 | 通过 pytest 测试 |

## 1. 文件读写

使用 pathlib.Path 处理文件路径。读写文本时建议指定 UTF-8 编码。

~~~python
from pathlib import Path

log_file = Path("study_log.txt")
log_file.write_text("Week 5 practice", encoding="utf-8")
content = log_file.read_text(encoding="utf-8")
print(content)
~~~

相对路径是相对于程序当前工作目录解析的，因此要注意你从哪个目录执行命令。

## 2. JSON

JSON 是一种常见的数据交换文本格式，Web API 经常使用它。Python 的 json 模块可以在 Python 数据和 JSON 文本之间进行转换。

~~~python
import json

response_data = {
    "status_code": 200,
    "success": True,
    "message": "OK",
}
json_text = json.dumps(response_data, indent=2)
parsed_data = json.loads(json_text)
print(parsed_data["status_code"])
~~~

- json.dumps()：Python 对象转换成 JSON 字符串。
- json.loads()：JSON 字符串解析成 Python 对象。
- json.dump() 和 json.load()：通过文件对象写入或读取 JSON。

## 3. 异常

异常表示程序执行过程中发生错误或特殊情况。

~~~python
raw_value = "42"
try:
    number = int(raw_value)
except ValueError:
    print("Please enter a valid integer.")
else:
    print(number)
~~~

只处理能够预期并合理恢复的错误。不要使用空的、过于宽泛的 except 隐藏所有问题。

## 4. HTTP 请求与响应

HTTP 客户端向服务器发送请求，服务器返回响应。

| 组成部分 | 含义 |
|---|---|
| Method | 请求方法，例如 GET 或 POST |
| URL | 目标资源地址 |
| Headers | 请求或响应的元数据 |
| Body | 可选的请求或响应数据 |
| Status code | 数字状态结果，例如 200、404、500 |

通常 2xx 表示成功，4xx 表示客户端请求问题，5xx 表示服务器端问题。仅凭状态码不能证明业务结果一定正确。

## 5. 发起一次练习 API 请求

~~~python
import requests

response = requests.get("https://httpbin.org/get", timeout=10)
print(response.status_code)
print(response.headers.get("content-type"))
print(response.json())
~~~

某些网络环境可能无法访问该练习服务。timeout 可以避免程序无限等待。不要将真实密码或 API Key 写入代码并提交到 GitHub。

## 6. 引导练习

打开 [json_utils.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-05/json_utils.py)，运行：

~~~bash
python 01-python-fundamentals/week-05/json_utils.py
~~~

阅读 save_json()、load_json() 和 to_int_or_none()。注意：数字转换函数处理了预期的转换异常；文件不存在或 JSON 格式错误时，则让异常清晰地传递给调用者。

## 7. 独立练习

创建 01-python-fundamentals/week-05/my_data_tools.py。

1. 编写函数，将字典保存为 JSON 文件。
2. 编写函数，读取文件并返回字典。
3. 安全地将有效或无效字符串转换为整数。
4. 从模拟 API 响应字典中读取 status_code。
5. 测试文件不存在、JSON 格式错误、字典键缺失和有效 JSON。
6. 如果网络允许，调用练习 API 并记录状态码、Content-Type 和响应字段。

**进阶练习：** 检查 API 风格的字典是否包含 status_code 和 success，缺少必需字段时给出清楚的错误信息。

## 8. 自动验证

~~~bash
python -m pytest 01-python-fundamentals/week-05 -v
~~~

测试使用 pytest 的 tmp_path fixture，在隔离的临时目录中创建文件，避免练习文件污染仓库。

## 9. 自测题

1. json.dumps() 和 json.loads() 有什么区别？
2. int("hello") 可能引发什么异常？
3. 为什么网络请求应该设置 timeout？
4. HTTP 状态码和响应 Body 有什么区别？
5. 为什么不能将 API Key 提交到 GitHub？

<details><summary>查看参考答案</summary>

1. dumps 将 Python 数据转换成 JSON 文本；loads 将 JSON 文本解析成 Python 数据。
2. ValueError。
3. 防止程序无限等待响应。
4. 状态码概括 HTTP 处理结果，Body 保存具体响应数据或说明。
5. 公开仓库可能泄露密钥，应使用环境变量或密钥管理服务。

</details>

<section class="python-quiz" data-week="5" data-pass-score="4" data-incomplete-message="请完成全部 {total} 道题。已回答：{answered} 道。" data-fail-message="暂未通关：{score}/{total}。需要答对 {required} 题，请复习后重试。" data-next-url="../../testing/" data-next-label="进入软件测试基础阶段" data-already-message="本周已在当前浏览器中通关。" data-complete-message="通过：{score}/{total}。第 {week} 周已通关。">
<h3>阶段测验 — 自动评分</h3>
<p>请完成全部 5 道题，答对至少 4 题即可通关。通关状态仅保存在当前浏览器中。</p>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>1. json.dumps() 的作用是什么？</p>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q1" value="a"> 解析 JSON 文本</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q1" value="b"> 将 Python 数据转换为 JSON 文本</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q1" value="c"> 删除 JSON 文件</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>2. json.loads() 的作用是什么？</p>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q2" value="a"> 将 JSON 文本解析为 Python 数据</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q2" value="b"> 写入文件</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q2" value="c"> 发送 HTTP 请求</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>3. int('hello') 可能引发哪种异常？</p>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q3" value="a"> KeyError</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q3" value="b"> ValueError</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q3" value="c"> TimeoutError</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>4. 为什么 HTTP 请求要设置 timeout？</p>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q4" value="a"> 避免无限等待</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q4" value="b"> 修改状态码</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q4" value="c"> 加密响应</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>5. HTTP 响应 Body 通常包含什么？</p>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q5" value="a"> 只有数字状态码</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q5" value="b"> 响应数据或详细信息</label>
<label class="quiz-option"><input type="radio" name="python-w5-zh-q5" value="c"> 请求方法</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<button type="button" class="quiz-check">检查答案</button>
<p class="quiz-feedback" aria-live="polite"></p>
</section>

## 第 5 周通关标准

- [ ] 读写 UTF-8 文本文件。
- [ ] 将字典转换为 JSON 并重新解析。
- [ ] 处理一种常见的数据转换异常。
- [ ] 解释 Method、URL、Headers、Body 和 Status Code。
- [ ] 能发起或解释带 timeout 的 GET 请求。
- [ ] 通过测试，并解释文件缺失和 JSON 格式错误的测试。

**提交证据：** 数据处理脚本、不含密钥的 JSON 示例、测试，以及一个失败场景的说明。

## 官方学习资源

- [Python 官方教程：输入与输出](https://docs.python.org/3/tutorial/inputoutput.html)
- [Python 官方教程：错误与异常](https://docs.python.org/3/tutorial/errors.html)
- [Python json 模块](https://docs.python.org/3/library/json.html)
- [MDN：HTTP 概览](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [Requests 官方文档](https://requests.readthedocs.io/en/latest/)
