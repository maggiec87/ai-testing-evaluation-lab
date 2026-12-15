# 第 1 周：Python 环境搭建与第一个程序

**建议用时：** 6 次学习，每次约 2 小时。**前置要求：** 无。

## 本周目标

完成 Python 环境检查，运行 Python 脚本，理解变量和基础数据类型，使用 print 和 f-string，并运行 pytest 测试。

## 学习安排

| 学习日 | 理论内容 | 实践成果 |
|---|---|---|
| 第 1 天 | Python、解释器、终端、脚本文件 | 记录 Python 版本 |
| 第 2 天 | 变量与赋值 | 创建三个变量 |
| 第 3 天 | 字符串、整数、浮点数、布尔值 | 输出数据及其类型 |
| 第 4 天 | print、表达式、f-string | 格式化学习记录 |
| 第 5 天 | 运行脚本、理解简单报错 | 修改并重新运行脚本 |
| 第 6 天 | pytest 与复习 | 完成本周通关 |

## 1. 安装和检查 Python

安装 Python 3.12 和 VS Code。在 VS Code 终端或 Windows PowerShell 中执行：

~~~powershell
python --version
python -m pip --version
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
~~~

macOS/Linux 用户使用 source .venv/bin/activate 激活虚拟环境。

虚拟环境用于隔离当前项目的 Python 依赖，避免不同项目的包互相影响。如果 Windows 无法识别 python，可以尝试 py --version，并检查 Python 是否已加入 PATH。

## 2. 运行 Python 文件

Python 脚本是一个以 .py 结尾的文本文件。Python 解释器负责执行文件中的指令。在仓库根目录运行：

~~~bash
python path/to/file.py
~~~

## 3. 变量与赋值

变量是一个用于引用数据的名称。赋值语句中的等号用于保存值，不表示数学上的相等。

~~~python
learner_name = "Maggie"
study_hours = 2
target_role = "AI Testing & Evaluation"
~~~

变量名建议使用有意义的 snake_case 命名方式。

## 4. 四种基础数据类型

| 类型 | 含义 | 示例 |
|---|---|---|
| str | 文本字符串 | "Router-A" |
| int | 整数 | 2 |
| float | 浮点数 | 1.5 |
| bool | 布尔值，True 或 False | True |

~~~python
device_name = "Router-A"
port_count = 8
firmware_version = 1.2
is_online = True

print(type(device_name))
print(type(port_count))
print(type(firmware_version))
print(type(is_online))
~~~

文本需要使用引号。"2" 是字符串，2 是整数。

## 5. 输出和格式化文本

~~~python
name = "Maggie"
hours = 2
print("Learner:", name)
print(f"{name} plans to study {hours} hours per day.")
~~~

f-string 可以在字符串中使用花括号插入变量或表达式的值。

## 6. 引导练习：创建学习记录

打开 [learning_log.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-01/learning_log.py)，运行：

~~~bash
python 01-python-fundamentals/week-01/learning_log.py
~~~

修改姓名、学习时长和目标岗位，再次运行。理解 build_learning_log() 和 format_learning_log() 分别返回什么。

## 7. 独立练习

创建文件 01-python-fundamentals/week-01/my_first_program.py。

1. 创建变量，分别保存设备型号、以太网端口数量、固件版本和设备是否在线。
2. 输出每个变量的值和类型。
3. 添加 learning_goal 变量，并使用 f-string 输出。
4. 修改一个值，运行前先预测输出。
5. 故意删除一个引号，运行程序并记录错误，然后修复。

**进阶练习：** 使用变量和算术表达式，计算一周学习 6 天的总分钟数。

## 8. 自动验证

在仓库根目录执行：

~~~bash
python -m pytest 01-python-fundamentals/week-01 -v
python -m pytest
~~~

测试会检查引导练习中的函数能否正确保存和格式化数据。阅读断言，理解测试实际验证了什么。测试通过只代表已检查的行为符合预期，并不意味着所有情况都正确。

## 9. 自测题

1. 什么是变量？
2. "8" 和 8 分别是什么类型？
3. print() 有什么作用？
4. 什么是 f-string？
5. 为什么要使用虚拟环境？

<details><summary>查看参考答案</summary>

1. 变量是用于引用一个值的名称。
2. "8" 是 str，8 是 int。
3. 在终端中显示数据。
4. 一种可以在花括号中插入表达式的格式化字符串。
5. 用于隔离项目依赖，避免不同项目的包相互影响。

</details>

<section class="python-quiz" data-week="1" data-pass-score="4" data-incomplete-message="请完成全部 {total} 道题。已回答：{answered} 道。" data-fail-message="暂未通关：{score}/{total}。需要答对 {required} 题，请复习后重试。" data-next-url="../week-02/" data-next-label="进入第 2 周" data-already-message="本周已在当前浏览器中通关。" data-complete-message="通过：{score}/{total}。第 {week} 周已通关。">
<h3>阶段测验 — 自动评分</h3>
<p>请完成全部 5 道题，答对至少 4 题即可通关。通关状态仅保存在当前浏览器中。</p>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>1. Python 中哪种数据类型用于表示文本？</p>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q1" value="a"> int（整数）</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q1" value="b"> str（字符串）</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q1" value="c"> bool（布尔值）</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>2. 数值 12 的类型是什么？</p>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q2" value="a"> int（整数）</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q2" value="b"> str（字符串）</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q2" value="c"> float（浮点数）</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>3. 哪个符号用于给变量赋值？</p>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q3" value="a"> =</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q3" value="b"> ==</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q3" value="c"> !=</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>4. 哪种写法可以在格式化字符串中插入变量？</p>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q4" value="a"> f&quot;Hello {name}&quot;</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q4" value="b"> &quot;Hello&quot; + name</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q4" value="c"> print(name)</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>5. 虚拟环境的主要作用是什么？</p>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q5" value="a"> 让 Python 运行更快</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q5" value="b"> 隔离项目依赖</label>
<label class="quiz-option"><input type="radio" name="python-w1-zh-q5" value="c"> 替代 Python 解释器</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<button type="button" class="quiz-check">检查答案</button>
<p class="quiz-feedback" aria-live="polite"></p>
</section>

## 第 1 周通关标准

- [ ] 确认 Python 3.12 和 pip 可以使用。
- [ ] 能够激活项目虚拟环境。
- [ ] 能够从终端创建并运行 .py 文件。
- [ ] 能解释 str、int、float 和 bool。
- [ ] 能使用变量、算术表达式、print 和 f-string。
- [ ] 不复制引导代码，独立完成练习。
- [ ] 运行本周 pytest 测试，并解释至少两个断言。

**提交证据：** 自己编写的脚本、一个遇到并修复的错误说明，以及测试运行结果。

## 官方学习资源

- [Python 官方教程：基础介绍](https://docs.python.org/3/tutorial/introduction.html)
- [Python 官方教程：解释器](https://docs.python.org/3/tutorial/interpreter.html)
- [VS Code：Python 入门教程](https://code.visualstudio.com/docs/python/python-tutorial)
- [pytest：快速入门](https://docs.pytest.org/en/stable/getting-started.html)
