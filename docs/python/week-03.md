# Week 3 — Strings and Collections

## Learning goals

- Work with strings and common string operations.
- Store multiple values in lists.
- Store key/value pairs in dictionaries.
- Remove duplicates with sets.
- Choose a data structure based on the task.

## 1. Strings

Strings represent text. They support indexing, slicing, and useful methods.

```python
device_name = "  Router-A  "

clean_name = device_name.strip()
print(clean_name)
print(clean_name.lower())
print(len(clean_name))
```

Useful operations include strip(), lower(), upper(), replace(), startswith(), and split().

## 2. Lists

A list is an ordered, changeable collection.

```python
status_codes = [200, 201, 404]

status_codes.append(500)

for code in status_codes:
    print(code)
```

Lists are useful when order matters or when you need to add, remove, or update items.

## 3. Dictionaries

A dictionary stores values under keys.

```python
response = {
    "status_code": 200,
    "content_type": "application/json",
    "success": True,
}

print(response["status_code"])
```

Dictionaries are useful for structured records such as API responses.

## 4. Sets

A set stores unique values and does not preserve a meaningful positional order.

```python
observed_codes = [200, 200, 404, 500, 404]
unique_codes = set(observed_codes)

print(unique_codes)
```

## 5. Choose the right structure

| Structure | Main property | Example use |
|---|---|---|
| String | Text | Device name |
| List | Ordered collection | Test execution sequence |
| Dictionary | Key/value mapping | API response |
| Set | Unique values | Unique status codes |

## Practice

1. Clean a device name by removing leading and trailing spaces.
2. Store five HTTP status codes in a list and print each one.
3. Create a dictionary representing an API response.
4. Convert a list with duplicate values into a set.
5. Write a function that counts how many status codes are in the 4xx range.

## Completion gate

Given a small data-processing problem, you can choose a suitable collection and explain why it fits.

## Reference

[Python Tutorial — Data Structures](https://docs.python.org/3/tutorial/datastructures.html)
