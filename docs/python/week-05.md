# Week 5 — Files, JSON, Exceptions, and HTTP Basics

## Learning goals

- Read and write text files.
- Parse JSON into Python data structures.
- Handle expected errors with try/except.
- Understand the basic shape of an HTTP request and response.
- Prepare for API testing.

## 1. Read and write files

Use pathlib to work with file paths and read or write text.

```python
from pathlib import Path

output_file = Path("study_log.txt")
output_file.write_text("Week 5: file practice", encoding="utf-8")

content = output_file.read_text(encoding="utf-8")
print(content)
```

## 2. JSON

JSON is a common format for exchanging structured data over HTTP.

```python
import json

response_data = {
    "status_code": 200,
    "success": True,
    "message": "OK",
}

json_text = json.dumps(response_data, indent=2)
print(json_text)

parsed_data = json.loads(json_text)
print(parsed_data["status_code"])
```

Python dictionaries and lists can be converted to JSON and parsed back.

## 3. Handle exceptions

An exception represents an error or unusual condition during execution.

```python
raw_value = "42"

try:
    number = int(raw_value)
    print(number)
except ValueError:
    print("Please provide a valid integer.")
```

Handle errors you can reasonably anticipate. Do not hide every error with a broad empty except block.

## 4. HTTP request and response

An HTTP client sends a request to a server. The server returns a response.

Important concepts:
- Method: the intended operation, such as GET or POST.
- URL: the target resource.
- Headers: metadata about the request or response.
- Body: optional data sent or returned.
- Status code: a numeric result such as 200, 404, or 500.

Read the [MDN HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview) before writing API tests.

## 5. Optional first request with Requests

After installing the project requirements, you can make a GET request to a service intended for API practice. Network access may be restricted by your environment.

```python
import requests

response = requests.get("https://httpbin.org/get", timeout=10)

print(response.status_code)
print(response.json())
```

A timeout prevents the client from waiting indefinitely. In real projects, also consider connection errors, authentication, rate limits, and data privacy.

## Practice

1. Write a short text file and read it back.
2. Convert a Python dictionary to JSON and parse it back.
3. Try converting valid and invalid strings to integers; handle ValueError.
4. Explain the difference between a request method, status code, header, and body.
5. If your network allows it, call the practice endpoint and record the status code and response keys.

## Completion gate

You can read/write a file, parse JSON, handle a known input error, and explain the main parts of an HTTP exchange.

## References

- [Python Tutorial — Input and Output](https://docs.python.org/3/tutorial/inputoutput.html)
- [Python Tutorial — Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html)
- [MDN HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [Requests Documentation](https://requests.readthedocs.io/en/latest/)
