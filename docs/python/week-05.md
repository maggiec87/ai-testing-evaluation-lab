# Week 5 — Files, JSON, Exceptions, and HTTP Basics

**Time:** six sessions × about two hours. **Prerequisite:** Weeks 1–4.

## Outcomes
Read and write files, serialize and parse JSON, handle expected exceptions, understand HTTP request/response structure, and make a basic API request.

## Study plan

| Session | Theory | Practice evidence |
|---|---|---|
| 1 | Paths and text files | Write and read a text file |
| 2 | JSON serialization and parsing | Save and reload a dictionary |
| 3 | Exceptions | Handle invalid numeric input |
| 4 | HTTP request/response | Label request and response parts |
| 5 | Requests and practice endpoint | Record response details |
| 6 | File and error tests | Pass pytest suite |

## 1. Read and write files

Use pathlib.Path to work with paths. Specify UTF-8 for text files.

~~~python
from pathlib import Path

log_file = Path("study_log.txt")
log_file.write_text("Week 5 practice", encoding="utf-8")
content = log_file.read_text(encoding="utf-8")
print(content)
~~~

A relative path is resolved from the current working directory.

## 2. JSON

JSON is a text format commonly used by web APIs. Python's json module converts Python values to JSON text and parses JSON text back into Python values.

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

- json.dumps(): Python object to JSON string.
- json.loads(): JSON string to Python object.
- json.dump() and json.load(): write/read through file objects.

## 3. Exceptions

An exception signals an error or unusual condition.

~~~python
raw_value = "42"
try:
    number = int(raw_value)
except ValueError:
    print("Please enter a valid integer.")
else:
    print(number)
~~~

Handle errors you can anticipate. Do not hide every problem with a broad empty except block.

## 4. HTTP request and response

An HTTP client sends a request to a server. The server returns a response.

| Part | Meaning |
|---|---|
| Method | Operation, e.g. GET or POST |
| URL | Target resource |
| Headers | Request/response metadata |
| Body | Optional data sent or returned |
| Status code | Numeric result, e.g. 200, 404, 500 |

A 2xx status generally indicates success; 4xx indicates a client-side issue; 5xx indicates a server-side issue. A status code alone does not prove the business result is correct.

## 5. Make a practice API request

~~~python
import requests

response = requests.get("https://httpbin.org/get", timeout=10)
print(response.status_code)
print(response.headers.get("content-type"))
print(response.json())
~~~

Network access may be blocked in some environments. A timeout prevents waiting indefinitely. Never commit real passwords or API keys to source control.

## 6. Guided practice

Open [json_utils.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-05/json_utils.py) and run:

~~~bash
python 01-python-fundamentals/week-05/json_utils.py
~~~

Inspect save_json(), load_json(), and to_int_or_none(). Notice that expected conversion errors are handled, while missing-file and malformed-JSON errors remain visible to the caller.

## 7. Independent exercises

Create 01-python-fundamentals/week-05/my_data_tools.py.

1. Save a dictionary to a JSON file.
2. Load the file and return a dictionary.
3. Convert valid and invalid strings to integers safely.
4. Read status_code from an API-like dictionary.
5. Test missing files, malformed JSON, missing keys, and valid JSON.
6. If network access permits, call the practice endpoint and record status, content type, and response keys.

**Stretch:** validate that an API-like dictionary contains status_code and success, and report a clear error when a field is missing.

## 8. Automated verification

~~~bash
python -m pytest 01-python-fundamentals/week-05 -v
~~~

The tests use pytest's tmp_path fixture to create temporary files in an isolated directory.

## 9. Self-check

1. Difference between json.dumps() and json.loads()?
2. What can int("hello") raise?
3. Why should a network request have a timeout?
4. Difference between status code and response body?
5. Why should API keys not be committed to GitHub?

<details><summary>Check your answers</summary>

1. dumps serializes Python values to JSON text; loads parses JSON text.
2. ValueError.
3. To avoid waiting indefinitely.
4. Status code summarizes the HTTP result; body contains response data or details.
5. Public repositories can expose committed secrets; use environment variables or a secret manager.

</details>

<section class="python-quiz" data-week="5" data-pass-score="4" data-incomplete-message="Please answer all {total} questions. Answered: {answered}." data-fail-message="Not passed: {score}/{total}. You need {required} correct answers. Review and try again." data-next-url="../../testing/" data-next-label="Continue to Software Testing" data-already-message="This checkpoint is already passed in this browser." data-complete-message="Passed: {score}/{total}. Week {week} checkpoint complete.">
<h3>Checkpoint quiz — automatic grading</h3>
<p>Answer all five questions. You need at least 4 correct answers to pass. Your pass status is saved in this browser only.</p>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>1. What does json.dumps() do?</p>
<label class="quiz-option"><input type="radio" name="python-w5-en-q1" value="a"> Parses JSON text</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q1" value="b"> Converts Python data to JSON text</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q1" value="c"> Deletes a JSON file</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>2. What does json.loads() do?</p>
<label class="quiz-option"><input type="radio" name="python-w5-en-q2" value="a"> Parses JSON text into Python data</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q2" value="b"> Writes a file</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q2" value="c"> Sends an HTTP request</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>3. Which exception can int('hello') raise?</p>
<label class="quiz-option"><input type="radio" name="python-w5-en-q3" value="a"> KeyError</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q3" value="b"> ValueError</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q3" value="c"> TimeoutError</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="a" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>4. Why set a timeout on an HTTP request?</p>
<label class="quiz-option"><input type="radio" name="python-w5-en-q4" value="a"> To prevent waiting indefinitely</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q4" value="b"> To change the status code</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q4" value="c"> To encrypt the response</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<div class="quiz-question" data-answer="b" data-correct-text="Correct" data-incorrect-text="Incorrect. Correct answer">
<p>5. What does an HTTP response body usually contain?</p>
<label class="quiz-option"><input type="radio" name="python-w5-en-q5" value="a"> The numeric status only</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q5" value="b"> Response data or details</label>
<label class="quiz-option"><input type="radio" name="python-w5-en-q5" value="c"> The request method</label>
<p class="quiz-result" aria-live="polite"></p>
</div>
<button type="button" class="quiz-check">Check answers</button>
<p class="quiz-feedback" aria-live="polite"></p>
</section>

## Week 5 completion gate

- [ ] Read and write a UTF-8 text file.
- [ ] Convert a dictionary to JSON and parse it back.
- [ ] Handle a known conversion error.
- [ ] Explain method, URL, headers, body, and status code.
- [ ] Make or explain a GET request with a timeout.
- [ ] Pass tests and explain missing-file and invalid-JSON cases.

**Commit evidence:** your data utility script, sample JSON without secrets, tests, and a failure-case explanation.

## Official references
- [Python — Input and Output](https://docs.python.org/3/tutorial/inputoutput.html)
- [Python — Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html)
- [Python json module](https://docs.python.org/3/library/json.html)
- [MDN — HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [Requests Documentation](https://requests.readthedocs.io/en/latest/)
