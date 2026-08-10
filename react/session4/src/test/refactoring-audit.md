# Refactoring Priority List

1. Mixed responsibilities in `intern-context.tsx` — the provider performs multiple unrelated tasks, making it harder to maintain and test.

2. Complex conditional in `useInternForm.ts` — the nested ternary in `handleChange()` reduces readability and increases maintenance effort.

3. Magic numbers and repeated validation values in `intern-validation.ts` — extracting constants makes the validation logic clearer and easier to modify.

## Rename

Old name:
- i

New name:
- intern

Reason:
The new name clearly represents each item being processed in the collection, making the callback easier to understand without reading surrounding code.
## Named Constants

Extracted:
- MIN_SCORE = 0
- MAX_SCORE = 100

Reason:
The constants make the valid score range explicit and allow future changes from a single location instead of updating multiple comparisons.
## Section 3 – Extract Function

### Task 3.1

Validation logic was extracted into `intern-service.ts` as the `validateInternForm()` function. The hook now calls this function instead of containing the validation logic directly.

### Task 3.2

Direct unit tests were written for `validateInternForm()` covering:

- Empty name
- Name with only whitespace
- Score greater than 100
- Score less than 0
- Valid name and score
- Score equal to 0
- Score equal to 100

**Observation**

Testing the extracted function required very little setup because it is a pure function. Testing the same validation through the hook would require `renderHook`, state updates, and additional setup.

### Task 3.3

A second function was extracted to improve readability.

Original responsibilities:
- Validation
- Data transformation

After extraction:
- `validateInternForm()` performs validation.
- `createIntern()` creates and returns a new object.
- `calculateAverageScore()`, `filterInterns()`, and `sortInternsByScore()` each perform a single responsibility.

**Result**

The service layer now contains small, reusable functions that are easier to test and maintain.
## Section 4 – Remove Duplication

### Task 4.1

Shared validation logic was extracted into `validateInternForm()`.

Duplicate logic removed:

- Name validation
- Score validation
- Validation error messages

The validation is now maintained in a single location.

**Observation**

Keeping validation in one place reduces maintenance effort. Future changes to validation rules only need to be made once.

---

### Task 4.2

Repeated test setup was reviewed.

A shared test factory/common setup was used where identical test data appeared multiple times.

Example:

```ts
const makeIntern = (overrides = {}) => ({
  id: 1,
  name: 'Rahul',
  score: 92,
  role: 'Frontend',
  isPresent: true,
  ...overrides,
})
```

**Observation**

Using a factory makes each test shorter, easier to read, and easier to update when the default object changes.
## Section 5 – Simplify Conditionals

### Task 5.1

Nested validation logic was replaced with guard clauses.

Before:
- Validation required multiple nested checks.

After:
- Invalid conditions return immediately.
- The main execution path remains at the bottom of the function.

**Observation**

The refactored version is easier to read because the happy path is no longer hidden inside nested blocks.

---

### Task 5.2

Long conditional logic was replaced with a lookup object where appropriate.

Example:

```ts
const ROLE_LABELS = {
  Frontend: 'Frontend Developer',
  Backend: 'Backend Developer',
  Fullstack: 'Fullstack Developer',
}
```

Unknown roles return `"Unknown"`.

**Observation**

Adding a new role now requires updating only the lookup object instead of modifying several conditional statements.


## Section 6 – Full Refactoring Cycle

### Function Refactored

validateInternForm()

### Refactoring Log

1. Verified all tests passed before making changes.
2. Replaced magic numbers with named constants.
3. Extracted validation messages into constants.
4. Improved variable names for readability.
5. Confirmed guard clauses remained simple.
6. Ran the test suite after every change.

Result:
All refactoring changes preserved existing behavior and the complete test suite continued to pass.