# Fail Fast Activity Audit

## Section 1 — Silent Failure Audit

### `src/hooks/useInternForm.ts`

- **Found:** `submit` previously returned when `addIntern` was missing, making a valid form submission appear successful.
- **Fix:** it now asserts that `addIntern` is a function before validation or mutation.
- **Highest risk:** a missing callback was hardest to diagnose because the user saw no error and no added intern.

### `src/hooks/useInternSearch.ts`

- **Found:** no `null`/`undefined` error returns, silent defaults, swallowed exceptions, or ambiguous failure returns.
- **Highest risk:** no current silent-failure pattern. Invalid intern data is rejected at the service/context boundary before searching.

### `src/contexts/intern-context.tsx`

- **Found:** initial data was previously sent to repository state without runtime boundary validation.
- **Fix:** `validateInternResponse` validates the response before `repository.replace` runs.
- **Highest risk:** malformed shared data would have caused failures later in unrelated components, far from the source.

### `src/utils/intern-validation.ts`

- **Found:** the legacy two-argument wrapper supplies display-only `isPresent` and `role` values for compatibility.
- **Assessment:** this is not used for entity creation; the service validates actual form objects. New code should import the service function directly.
- **Highest risk:** treating the legacy wrapper as full entity validation could hide missing form fields.

## Silent Failure Priority List

1. Swallowed storage parse error in `src/repositories/intern-repository.ts:11` — corrupt `localStorage` would silently appear as an empty intern list after refresh.
2. Missing `addIntern` callback in `src/hooks/useInternForm.ts:69` — a valid submit could do nothing without an actionable error.
3. Unvalidated data before `repository.replace` in `src/contexts/intern-context.tsx:79` — malformed data could enter global state and fail far from the boundary.

## Section 2 — Fixed Silent Failures

### Null/undefined-style failure

`useInternForm.submit` no longer silently returns for a missing callback; it throws an assertion error with the received type. There were no caller null checks to remove because the callback was assumed to exist by the form component. That assumption was undocumented, which is exactly why the silent return was risky.

### Swallowed exception

`readStoredInterns` now rethrows JSON/localStorage failures with the storage key and original error message. Previously the caller received an empty list, so the dashboard would silently look like it had no interns instead of revealing corrupted persistence.

### Silent defaults

No unsafe `||` or `??` fallback for a required production value existed in the audited files. The only compatibility defaults are in the old two-argument validation wrapper and are documented; entity creation uses the complete form object and rejects invalid data. The correct distinction is whether absence is a valid optional state (no saved list yet) or a caller contract violation (missing form callback or malformed intern).

## Section 3 — Guard Clauses

### What changed

`validateInternForm` now stops before any trimming, range comparison, or entity creation when the form is missing or has invalid field types. Before the refactor, property access and string operations happened immediately and could produce unclear runtime errors.

The first operation on every call is now a cheap structural assertion.

## Guard Clause Order — `validateInternForm`

Before:

1. Trim `name`
2. Compare `score` range

After:

1. Check that the form is a non-null object.
2. Check `name` and `score` types.
3. Check that `role` is a non-empty string.
4. Check blank name and score range.

Reason for reordering: cheap shape/type checks prevent unclear property-access failures and avoid doing string or numeric work on invalid input.

Each guard has a direct unit test. Testing these pure service guards is simpler than exercising them through a hook/component because no renderer, event simulation, or context provider is required.

## Section 4 — Error Message Audit

| File | Current message | All three answers? | Improved message |
|---|---|---|---|
| `intern-service.ts` | `Name is required` | No | `createIntern: expected valid form, got: {…}; Name is required` |
| `useInternForm.ts` | no error for missing callback | No | `useInternForm.submit: expected addIntern callback, got: undefined` |
| `intern-context.tsx` | `useInterns must be used inside InternProvider` | No | `useInterns: expected an InternProvider ancestor, got: no context` |
| `intern-repository.ts` | swallowed parse error | No | `readStoredInterns: expected valid JSON in intern-dashboard.interns, got: …` |

Improving these messages required preserving the actual invalid value or error in scope. The callback type and caught error were already available; `createIntern` now serializes the supplied form when it rejects it.

## 2am Test — `readStoredInterns`

Error message: `readStoredInterns: expected valid JSON in intern-dashboard.interns, got: Unexpected token …`

What I know from this message alone:

- Which function failed: `readStoredInterns`.
- What the rule is: persisted interns must be valid JSON.
- What failed: the saved value could not be parsed.

What I would do next without reading code:

1. Inspect the `intern-dashboard.interns` localStorage entry.
2. Find the code or browser action that last wrote it.
3. Clear or migrate the corrupt value if it came from an older schema.

The original behaviour—returning an empty list—would not be enough because it hid corruption as normal empty data.

## Section 5 — Assertions

`assert` throws for broken programmer contracts: wrong form shape, missing injected callback, invalid configuration, or an impossible postcondition. The validation logic below it returns user-facing errors for expected input mistakes such as a blank name or out-of-range score. Assertions are unconditional contract failures; validation errors are recoverable UI feedback.

`sortInternsByScore` now asserts its output order after sorting. The assertion should not realistically fail with JavaScript’s `sort` implementation, so it is primarily executable documentation. Such assertions become valuable when the implementation changes, when a comparator becomes complex, or when data can be transformed by external code.

## Section 6 — Boundary and Configuration Validation

`validateInternResponse` validates array shape and every intern field before shared state is updated. Without it, malformed data could be stored and later render as missing names, invalid scores, or unrelated component errors. With it, the boundary throws an error naming the invalid item and field immediately.

`src/config.ts` validates `VITE_APP_NAME` at import time, and `src/main.tsx` imports it during application startup. Import-time validation is fail-fast because the application cannot render in an invalid configuration; on-demand validation would allow the app to start and fail later in an unrelated user flow.

## Explore Activities

### Explore 1

`sortInternsByScore` calls `Array.prototype.sort` and assumes it returns a sorted array. A postcondition assertion verifies this assumption after the call. The assumption is now executable and documented instead of implicit.

### Explore 2

The sort function copies and sorts the array, then asserts the requested ordering. This demonstrates that postconditions can catch a mismatch between a function’s promise and its output—even when unit tests do not cover a particular data arrangement.

### Explore 3

TypeScript prop errors are compile-time errors for typed code; missing keys and unmounted-state-update notices are development warnings. Errors stop or prevent incorrect execution sooner; warnings identify risky behaviour but allow the application to continue, making them fail-slow.

### Explore 4

`Result<T, E>`/`Either` returns either a success value or an explicit error value. Callers must handle both branches, so it is fail-explicit rather than fail-silent. It is preferable to throwing when failure is expected and recoverable—for example, validation results, network outcomes, or batch processing—while throwing is useful for broken invariants and programmer errors.
