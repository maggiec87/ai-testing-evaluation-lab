# 第 4 周：函数、参数与模块

**建议用时：** 6 次学习，每次约 2 小时。**前置要求：** 第 1–3 周。

## 本周目标

编写可复用函数，区分参数和返回值，使用默认参数，导入模块，并能够独立测试函数。

## 学习安排

| 学习日 | 理论内容 | 实践成果 |
|---|---|---|
| 第 1 天 | 定义和调用函数 | 状态码分类函数 |
| 第 2 天 | 参数与返回值 | 清理设备名称 |
| 第 3 天 | 局部变量与作用域 | 推演函数调用 |
| 第 4 天 | 默认参数和关键字参数 | 验证可配置输入 |
| 第 5 天 | 模块与导入 | 将代码拆分成两个文件 |
| 第 6 天 | 单元测试与复习 | 通过 pytest 测试 |

## 1. 为什么需要函数

函数是一个有名称、可以重复调用的代码块。一个好的函数通常只负责一件明确的事情。

~~~python
def is_success_status(status_code):
    return 200 <= status_code <= 299

result = is_success_status(200)
print(result)
~~~

## 2. 参数与返回值

参数写在函数定义中，调用函数时传入的值称为实参。return 将结果返回给调用者。

~~~python
def normalize_name(name):
    cleaned_name = name.strip()
    return cleaned_name

device_name = normalize_name("  Router-A  ")
print(device_name)
~~~

如果其他代码还需要使用结果，通常应该 return，而不是只用 print() 显示。

## 3. 变量作用域

在函数内部创建的变量通常是局部变量。尽量通过参数和返回值明确传递数据，不要过度依赖全局变量。

## 4. 默认参数与关键字参数

~~~python
def is_valid_name(name, max_length=32):
    cleaned = name.strip()
    return 1 <= len(cleaned) <= max_length

print(is_valid_name("Router-A"))
print(is_valid_name("Router-A", max_length=16))
~~~

调用者没有提供参数时，Python 会使用默认值。

## 5. 模块

模块就是一个可以被其他 Python 文件导入的 Python 文件。

~~~text
my_project/
  name_utils.py
  main.py
~~~

name_utils.py：

~~~python
def normalize_name(name):
    return name.strip()
~~~

main.py：

~~~python
from name_utils import normalize_name
print(normalize_name("  Router-A  "))
~~~

## 6. 引导练习

打开 [functions_practice.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-04/functions_practice.py)，运行：

~~~bash
python 01-python-fundamentals/week-04/functions_practice.py
~~~

观察 validate_device_name()。它返回两个值：布尔验证结果和说明原因。分别测试空名称、有效名称和最大长度名称。

## 7. 独立练习

创建 01-python-fundamentals/week-04/my_functions.py。

1. 编写 is_success_status(code)，判断状态码是否在 200–299。
2. 编写 normalize_device_name(name)，去除首尾空格。
3. 编写 validate_device_name(name, max_length=32)。
4. 同时返回验证结果和可读的原因说明。
5. 将可复用函数放入单独模块，再在主程序中导入。
6. 测试最小值、最大值和无效输入。

**进阶练习：** 增加规则，拒绝包含斜杠的名称。将规则单独封装并编写测试。

## 8. 自动验证

~~~bash
python -m pytest 01-python-fundamentals/week-04 -v
~~~

阅读参数化测试中的输入和预期结果，解释每个测试为什么有必要。

## 9. 自测题

1. 形参和实参有什么区别？
2. return 有什么作用？
3. 为什么返回值通常比 print 更有用？
4. 什么是模块？
5. 调用时省略默认参数会怎样？

<details><summary>查看参考答案</summary>

1. 形参出现在函数定义中，实参是在调用时传入的值。
2. 将结果返回给调用者，并结束当前函数调用。
3. 调用者可以保存、比较、转换或测试返回值。
4. 一个可以被导入的 Python 文件。
5. Python 会使用默认值。

</details>

<section class="python-quiz" data-week="4" data-pass-score="4" data-incomplete-message="请完成全部 {total} 道题。已回答：{answered} 道。" data-fail-message="暂未通关：{score}/{total}。需要答对 {required} 题，请复习后重试。" data-next-url="../week-05/" data-next-label="进入第 5 周" data-already-message="本周已在当前浏览器中通关。" data-complete-message="通过：{score}/{total}。第 {week} 周已通关。">
<h3>阶段测验 — 自动评分</h3>
<p>请完成全部 5 道题，答对至少 4 题即可通关。通关状态仅保存在当前浏览器中。</p>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>1. 函数的形参写在哪里？</p>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q1" value="a"> 函数定义中</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q1" value="b"> 只在函数输出中</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q1" value="c"> 注释中</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>2. return 的作用是什么？</p>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q2" value="a"> 只显示文本</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q2" value="b"> 将结果返回给调用者</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q2" value="c"> 导入另一个文件</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>3. 为什么返回值便于测试？</p>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q3" value="a"> 可以对结果断言并重复使用</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q3" value="b"> 一定能让代码更快</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q3" value="c"> 可以阻止所有异常</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>4. 什么是 Python 模块？</p>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q4" value="a"> 一个可以被导入的 Python 文件</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q4" value="b"> 一种变量类型</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q4" value="c"> 一个循环关键字</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>5. 什么时候会使用默认参数值？</p>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q5" value="a"> 每次导入函数时</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q5" value="b"> 调用者省略该参数时</label>
<label class="quiz-option"><input type="radio" name="python-w4-zh-q5" value="c"> 只有参数值为零时</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<button type="button" class="quiz-check">检查答案</button>
<p class="quiz-feedback" aria-live="polite"></p>
</section>

## 第 4 周通关标准

- [ ] 定义并调用带参数的函数。
- [ ] 使用返回值，并理解它与 print 的区别。
- [ ] 使用默认参数。
- [ ] 从另一个模块导入函数。
- [ ] 让函数职责保持清晰。
- [ ] 通过测试并解释一个边界测试。

**提交证据：** 一个由两个文件组成的小程序、测试，以及函数职责划分说明。

## 官方学习资源

- [Python 官方教程：定义函数](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)
- [Python 官方教程：模块](https://docs.python.org/3/tutorial/modules.html)
- [pytest：断言](https://docs.pytest.org/en/stable/how-to/assert.html)
