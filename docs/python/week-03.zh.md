# 第 3 周：字符串与数据集合

**建议用时：** 6 次学习，每次约 2 小时。**前置要求：** 第 1–2 周。

## 本周目标

处理文本、保存多个数据、表示结构化记录、去重，并使用 Python 集合统计测试结果。

## 学习安排

| 学习日 | 理论内容 | 实践成果 |
|---|---|---|
| 第 1 天 | 字符串索引、切片和方法 | 清理设备名称 |
| 第 2 天 | 列表及常用操作 | 处理测试结果 |
| 第 3 天 | 字典与键值对 | 表示 API 响应 |
| 第 4 天 | 集合与去重 | 查找唯一状态码 |
| 第 5 天 | 选择合适的数据结构 | 汇总测试结果 |
| 第 6 天 | 空数据和重复数据测试 | 通过 pytest 测试 |

## 1. 字符串

字符串用于表示文本。常用方法包括 strip()、lower()、upper()、replace() 和 split()。

~~~python
raw_name = "  Router-A  "
clean_name = raw_name.strip()
print(clean_name.lower())
print(len(clean_name))
~~~

字符串是不可变对象。调用 strip() 等方法会返回新字符串，不会直接修改原字符串。

## 2. 列表

列表是有序、可修改的集合，可以包含重复值。

~~~python
status_codes = [200, 404, 200]
status_codes.append(503)
for code in status_codes:
    print(code)
~~~

常见操作包括索引、切片、append()、remove()、len() 和遍历。

## 3. 字典

字典使用键值对保存数据，适合表示结构化记录和 JSON 风格的数据。

~~~python
api_response = {
    "status_code": 200,
    "success": True,
    "message": "OK",
}
print(api_response["status_code"])
~~~

使用方括号访问不存在的键会引发 KeyError。

## 4. 集合

集合只保存唯一元素，适合去重和成员检查，但不适合表达有位置顺序要求的序列。

~~~python
codes = [200, 200, 404, 503, 404]
unique_codes = set(codes)
print(unique_codes)
~~~

如果需要保留原始顺序，可以使用列表方式处理，或使用 dict.fromkeys()。

## 5. 如何选择数据结构

| 类型 | 主要特征 | 测试相关示例 |
|---|---|---|
| 字符串 | 文本 | 设备名称 |
| 列表 | 有序、可修改 | 测试结果 |
| 字典 | 键值映射 | API 响应 |
| 集合 | 元素唯一 | 唯一错误码 |

## 6. 引导练习

打开 [collections_practice.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-03/collections_practice.py)，运行：

~~~bash
python 01-python-fundamentals/week-03/collections_practice.py
~~~

运行前，先预测 [200, 200, 404, 503, 201] 去重后的结果和各类状态码数量。

## 7. 独立练习

创建 01-python-fundamentals/week-03/my_collections.py。

1. 去掉设备名称首尾空格，并转换为小写。
2. 使用列表保存五个 HTTP 状态码并逐个输出。
3. 创建一个表示 API 响应的字典。
4. 去除重复状态码，同时保留第一次出现的顺序。
5. 统计 success、client error、server error 和 other 的数量。
6. 测试空列表和包含重复值的列表。

**进阶练习：** 给定一个由多个响应字典组成的列表，提取所有状态码组成新列表。

## 8. 自动验证

~~~bash
python -m pytest 01-python-fundamentals/week-03 -v
~~~

重点检查空输入、重复值和顺序相关测试。

## 9. 自测题

1. 字符串是否可以原地修改？
2. 哪种数据结构可以将 status_code 映射到一个值？
3. 哪种数据结构只保存唯一元素？
4. 为什么在需要保留顺序时，集合可能不合适？
5. 使用方括号访问不存在的字典键会怎样？

<details><summary>查看参考答案</summary>

1. 不可以，字符串是不可变的。
2. 字典。
3. 集合。
4. 集合不表达有位置顺序要求的序列。
5. 会引发 KeyError。

</details>

<section class="python-quiz" data-week="3" data-pass-score="4" data-incomplete-message="请完成全部 {total} 道题。已回答：{answered} 道。" data-fail-message="暂未通关：{score}/{total}。需要答对 {required} 题，请复习后重试。" data-next-url="../week-04/" data-next-label="进入第 4 周" data-already-message="本周已在当前浏览器中通关。" data-complete-message="通过：{score}/{total}。第 {week} 周已通关。">
<h3>阶段测验 — 自动评分</h3>
<p>请完成全部 5 道题，答对至少 4 题即可通关。通关状态仅保存在当前浏览器中。</p>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>1. strip() 通常对字符串做什么处理？</p>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q1" value="a"> 去除首尾空白字符</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q1" value="b"> 对字符排序</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q1" value="c"> 转换成整数</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>2. 哪种集合有顺序且允许重复元素？</p>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q2" value="a"> set（集合）</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q2" value="b"> list（列表）</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q2" value="c"> 仅字典键</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>3. 哪种数据结构保存键值对？</p>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q3" value="a"> 字典</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q3" value="b"> 字符串</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q3" value="c"> 集合</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>4. set（集合）的主要用途是什么？</p>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q4" value="a"> 保留重复值</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q4" value="b"> 保存唯一值</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q4" value="c"> 保持位置顺序</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="回答正确" data-incorrect-text="回答不正确，正确答案">
<p>5. 使用方括号访问不存在的字典键通常会发生什么？</p>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q5" value="a"> KeyError</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q5" value="b"> ValueError</label>
<label class="quiz-option"><input type="radio" name="python-w3-zh-q5" value="c"> 自动创建该键</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<button type="button" class="quiz-check">检查答案</button>
<p class="quiz-feedback" aria-live="polite"></p>
</section>

## 第 3 周通关标准

- [ ] 使用字符串方法清理和检查文本。
- [ ] 创建、添加和遍历列表。
- [ ] 创建和读取字典。
- [ ] 解释集合适合解决什么问题。
- [ ] 汇总一组 HTTP 状态码。
- [ ] 通过本周测试，并解释空列表测试。

**提交证据：** 独立编写的数据处理脚本，以及选择不同数据结构的理由。

## 官方学习资源

- [Python 官方教程：数据结构](https://docs.python.org/3/tutorial/datastructures.html)
- [Python 标准类型：字符串](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str)
- [Python 标准类型：字典](https://docs.python.org/3/library/stdtypes.html#mapping-types-dict)
