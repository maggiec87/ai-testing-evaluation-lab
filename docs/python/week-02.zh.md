# 第 2 周：条件判断、布尔逻辑与循环

**建议用时：** 6 次学习，每次约 2 小时。**前置要求：** 第 1 周。

## 本周目标

掌握条件分支、布尔表达式和循环，能够处理不同输入，并针对边界值设计测试。

## 学习安排

| 学习日 | 理论内容 | 实践成果 |
|---|---|---|
| 第 1 天 | 比较运算符与布尔值 | 预测 True/False |
| 第 2 天 | if / elif / else | 判断数字正负 |
| 第 3 天 | and / or / not | 组合两个条件 |
| 第 4 天 | for 与 range | 遍历状态码 |
| 第 5 天 | while 与计数器 | 模拟有限重试 |
| 第 6 天 | 边界值与复习 | 通过 pytest 测试 |

## 1. 比较运算

比较运算符包括 ==、!=、>、<、>= 和 <=，结果为 True 或 False。

~~~python
http_status = 200
print(http_status == 200)
print(http_status >= 400)
~~~

注意区分 =（赋值）和 ==（比较）。

## 2. 使用 if / elif / else 做判断

~~~python
temperature = 28
if temperature >= 30:
    result = "hot"
elif temperature >= 20:
    result = "comfortable"
else:
    result = "cool"
print(result)
~~~

Python 使用缩进表示代码块。程序会执行第一个条件为真的分支。

## 3. 组合布尔条件

- and：两个条件都必须为真。
- or：至少一个条件为真。
- not：对布尔值取反。

~~~python
name = "Router-A"
is_authenticated = True
can_save = name != "" and is_authenticated
print(can_save)
~~~

## 4. for 循环

for 循环用于依次处理一个序列中的元素。

~~~python
status_codes = [200, 404, 503]
for code in status_codes:
    print(code)
~~~

range(1, 4) 会产生 1、2、3，不包含结束值 4。

## 5. while 循环

只要条件为真，while 循环就会继续执行。

~~~python
attempt = 1
while attempt <= 3:
    print(f"Attempt {attempt}")
    attempt += 1
~~~

必须更新循环条件依赖的状态，否则可能产生无限循环。

## 6. 引导练习

打开 [conditions.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-02/conditions.py)，运行：

~~~bash
python 01-python-fundamentals/week-02/conditions.py
~~~

分别手动推演 200、404、503 和 302 的分类结果。解释 make_attempt_labels(3) 为什么会生成三个标签。

## 7. 独立练习

创建 01-python-fundamentals/week-02/my_conditions.py。

1. 编写函数，判断数字是 positive、negative 还是 zero。
2. 将 HTTP 状态码分类为 success（200–299）、client error（400–499）、server error（500–599）或 other。
3. 遍历状态码列表，输出每个状态码及其分类。
4. 模拟三次登录尝试，达到三次后停止。
5. 对重要边界值分别测试边界前、边界本身和边界后的情况。

**进阶练习：** 不使用 count()，统计列表中成功响应的数量。

## 8. 自动验证

~~~bash
python -m pytest 01-python-fundamentals/week-02 -v
~~~

测试使用参数化方式检查多组输入。重点理解 199/200/299/300、399/400/499/500/599/600 这些边界。

## 9. 自测题

1. = 和 == 有什么区别？
2. 什么情况下会执行 else？
3. and 要求什么条件？
4. 为什么 while 可能变成无限循环？
5. range(1, 4) 是否包含 4？

<details><summary>查看参考答案</summary>

1. = 用于赋值，== 用于比较。
2. 前面的条件都不成立时。
3. 两个表达式都必须为真。
4. 循环条件始终为真，例如计数器没有更新。
5. 不包含，只产生 1、2、3。

</details>

<section class="python-quiz" data-week="2" data-pass-score="4" data-incomplete-message="请完成全部 {total} 道题。已回答：{answered} 道。" data-fail-message="暂未通关：{score}/{total}。需要答对 {required} 题，请复习后重试。" data-next-url="../week-03/" data-next-label="进入第 3 周" data-already-message="本周已在当前浏览器中通关。" data-complete-message="通过：{score}/{total}。第 {week} 周已通关。">
<h3>阶段测验 — 自动评分</h3>
<p>请完成全部 5 道题，答对至少 4 题即可通关。通关状态仅保存在当前浏览器中。</p>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>1. 哪个运算符用于比较两个值是否相等？</p>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q1" value="a"> =</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q1" value="b"> ==</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q1" value="c"> and</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>2. and 表达式为真需要满足什么条件？</p>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q2" value="a"> 至少一个条件为真</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q2" value="b"> 两个条件都为真</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q2" value="c"> 两个条件都为假</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>3. range(1, 4) 会产生哪些值？</p>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q3" value="a"> 1、2、3、4</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q3" value="b"> 1、2、3</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q3" value="c"> 0、1、2、3</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>4. 什么情况下 while 循环可能无限执行？</p>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q4" value="a"> 循环条件始终无法变为假</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q4" value="b"> 循环中使用了列表</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q4" value="c"> 循环中使用了 print</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>5. 本课程中 HTTP 404 属于哪一类？</p>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q5" value="a"> 成功</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q5" value="b"> 客户端错误</label>
<label class="quiz-option"><input type="radio" name="python-w2-zh-q5" value="c"> 服务器错误</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<button type="button" class="quiz-check">检查答案</button>
<p class="quiz-feedback" aria-live="polite"></p>
</section>

## 第 2 周通关标准

- [ ] 正确使用比较运算符和布尔运算符。
- [ ] 能编写 if/elif/else 条件分支。
- [ ] 能编写 for 循环和可正常结束的 while 循环。
- [ ] 能按照范围分类 HTTP 状态码。
- [ ] 理解边界测试，并测试多个边界值。
- [ ] 通过本周 pytest 测试，并解释两个参数化测试。

**提交证据：** 独立编写的脚本、测试用例，以及一段说明：你如何通过边界测试避免错误。

## 官方学习资源

- [Python 官方教程：更多控制流工具](https://docs.python.org/3/tutorial/controlflow.html)
- [Python 内置函数：range()](https://docs.python.org/3/library/functions.html#func-range)
- [pytest：参数化测试](https://docs.pytest.org/en/stable/how-to/parametrize.html)
