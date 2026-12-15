# Test Design: From Requirements to Test Cases

## Learning objectives

Turn a requirement into testable conditions and design a compact set of tests that covers meaningful behavior.

## 1. Requirement, test condition, and test case

- **Requirement:** what the product is expected to do.
- **Test condition:** an aspect of the requirement that can be checked.
- **Test case:** specific preconditions, inputs, actions, and expected results.

Example requirement: a device name must contain 1–32 characters.

Possible test conditions include accepting the minimum and maximum lengths, rejecting an empty value, and rejecting a value longer than the maximum.

## 2. Equivalence partitioning

Equivalence partitioning divides inputs into groups expected to behave similarly. Choose representative values from each group.

| Partition | Example | Expected result |
|---|---|---|
| Empty | Empty string | Reject |
| Valid length | Router-A | Accept |
| Too long | 33 characters | Reject |

This technique reduces redundant tests; it does not prove every value in a partition behaves identically.

## 3. Boundary value analysis

Defects often occur at the edges of allowed ranges. For a length range of 1–32, test:

- 0 characters — just below the minimum.
- 1 character — minimum.
- 2 characters — just above the minimum.
- 31 characters — just below the maximum.
- 32 characters — maximum.
- 33 characters — just above the maximum.

## 4. Decision tables

Use a decision table when the result depends on combinations of conditions.

Example: a user can save a setting only when the name is valid and the user is authenticated.

| Name valid? | Authenticated? | Expected behavior |
|---|---|---|
| Yes | Yes | Save succeeds |
| Yes | No | Access is denied |
| No | Yes | Validation error |
| No | No | Access is denied; no setting is changed |

## 5. Write a test case

| Field | Example |
|---|---|
| ID | CFG-001 |
| Title | Accept a valid device name |
| Preconditions | User is signed in and on the configuration page |
| Test data | Router-A |
| Steps | Enter the name and select Save |
| Expected result | Confirmation appears and the saved value is displayed |
| Priority | High |

Expected results should be observable. “Works correctly” is not specific enough.

## 6. Independent practice

Design tests for the 1–32 character device-name requirement.

1. List valid and invalid equivalence partitions.
2. Identify the six boundary values above.
3. Add cases for leading/trailing spaces and unsupported characters.
4. Write at least 10 complete test cases.
5. Mark which cases are suitable for automation and explain why.

## Self-check

Explain why equivalence partitioning reduces redundant test cases, why boundary values are useful, when a decision table is appropriate, and the difference between a test condition and a test case.

## References

- [ISTQB Foundation Level](https://istqb.org/certifications/certified-tester-foundation-level/)
- [ISTQB Glossary](https://glossary.istqb.org/)
