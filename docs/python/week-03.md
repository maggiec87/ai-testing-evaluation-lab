# Week 3 — Strings and Collections

**Time:** six sessions × about two hours. **Prerequisite:** Weeks 1–2.

## Outcomes
Process text, store sequences, represent structured records, remove duplicates, and summarize test results.

## Study plan

| Session | Theory | Practice evidence |
|---|---|---|
| 1 | String indexing, slicing, methods | Normalize a device name |
| 2 | Lists and list methods | Process test results |
| 3 | Dictionaries and key/value pairs | Model an API response |
| 4 | Sets and uniqueness | Find unique status codes |
| 5 | Select suitable data structures | Summarize test results |
| 6 | Empty and duplicate data | Pass pytest suite |

## 1. Strings

Strings represent text. Common methods include strip(), lower(), upper(), replace(), and split().

~~~python
raw_name = "  Router-A  "
clean_name = raw_name.strip()
print(clean_name.lower())
print(len(clean_name))
~~~

Strings are immutable: methods return a new string rather than changing the original.

## 2. Lists

Lists are ordered and mutable. They can contain duplicate values.

~~~python
status_codes = [200, 404, 200]
status_codes.append(503)
for code in status_codes:
    print(code)
~~~

Useful operations include indexing, slicing, append(), remove(), len(), and iteration.

## 3. Dictionaries

Dictionaries map keys to values. They are useful for structured records and JSON-like data.

~~~python
api_response = {
    "status_code": 200,
    "success": True,
    "message": "OK",
}
print(api_response["status_code"])
~~~

Accessing a missing key with square brackets raises KeyError.

## 4. Sets

Sets contain unique values. They are useful for membership checks and removing duplicates, but do not represent a meaningful positional order.

~~~python
codes = [200, 200, 404, 503, 404]
unique_codes = set(codes)
print(unique_codes)
~~~

If order matters, use a list-based approach or dict.fromkeys().

## 5. Choose a structure

| Structure | Key property | Testing example |
|---|---|---|
| String | Text | Device name |
| List | Ordered, mutable | Test results |
| Dictionary | Key/value mapping | API response |
| Set | Unique items | Unique error codes |

## 6. Guided practice

Open [collections_practice.py](https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/01-python-fundamentals/week-03/collections_practice.py) and run:

~~~bash
python 01-python-fundamentals/week-03/collections_practice.py
~~~

Predict the unique codes and category counts for [200, 200, 404, 503, 201] before running it.

## 7. Independent exercises

Create 01-python-fundamentals/week-03/my_collections.py.

1. Trim spaces and lowercase a device name.
2. Store five HTTP codes in a list and print them.
3. Build a dictionary for an API response.
4. Return unique status codes while preserving first-seen order.
5. Count success, client-error, server-error, and other responses.
6. Test empty lists and duplicates.

**Stretch:** given a list of response dictionaries, extract all status codes into a new list.

## 8. Automated verification

~~~bash
python -m pytest 01-python-fundamentals/week-03 -v
~~~

Review tests for empty input, duplicates, and ordering.

## 9. Self-check

1. Are strings mutable?
2. Which structure maps status_code to a value?
3. Which structure stores unique values?
4. Why can a set be unsuitable when order matters?
5. What happens when a dictionary key is missing?

<details><summary>Check your answers</summary>

1. No, strings are immutable.
2. A dictionary.
3. A set.
4. A set does not represent a positional sequence.
5. Square-bracket access raises KeyError.

</details>

## Week 3 completion gate

- [ ] Clean and inspect strings.
- [ ] Add and iterate through lists.
- [ ] Create and read dictionaries.
- [ ] Explain when sets are useful.
- [ ] Summarize a list of HTTP status codes.
- [ ] Pass tests and explain the empty-list test.

**Commit evidence:** your script and a note explaining your data-structure choices.

## Official references
- [Python — Data Structures](https://docs.python.org/3/tutorial/datastructures.html)
- [Python — Text Sequence Type](https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str)
- [Python — Mapping Types](https://docs.python.org/3/library/stdtypes.html#mapping-types-dict)
