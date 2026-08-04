# Engineering Principles — Separation of Concerns

## Activity questions and answers

## Prerequisites

**Question: Are the prerequisites complete?**

**Answer:** Yes. The dashboard has passing tests; validation and filtering are pure functions in the service layer; and `SummaryBar` is split into `SummaryBarContainer` and presentational `SummaryBar`.

## Section 1 — Recognising concerns

### Task 1.1 — The one-sentence test

**Question: What is the one-sentence job of each file, and which file mixed the most concerns before the refactor?**

```ts
// intern-context.tsx
// Job: "This file wires intern services and repository state into a context value for the UI."
// Concerns mixed: Only seed-data loading; it contains no business rules.

// useInternForm.ts
// Job: "This hook coordinates form state, service validation, and an injected add action."
// Concerns mixed: None; it is intentionally a coordination hook.

// useInternSearch.ts
// Job: "This hook manages search UI state and applies service-level filtering and averaging."
// Concerns mixed: None; it coordinates UI state with pure services.

// SummaryBar.tsx
// Job: "This component renders summary values supplied by its container."
// Concerns mixed: None; it only renders props.

// AddInternForm.tsx
// Job: "This component renders the add-intern form and delegates behaviour to useInternForm."
// Concerns mixed: None; it contains UI markup and event binding only.
```

Before the refactor, `intern-context.tsx` mixed the most concerns: loading state, seed data, ID generation, score normalization, and list mutation.

### Task 1.2 — Label the violations

**Question: For each snippet, what is its current layer, correct layer, and why is it misplaced?**

|       Snippet    |    Current layer    |    Correct layer      |      Why       |
| A — form-name validation | Wiring/context | Service | Validation is a reusable business rule. |
| A — `Date.now()` ID generation | Wiring/context | Service | Entity creation and injectable ID generation belong together. |
| A — score rounding | Wiring/context | Service | Score normalization is business logic. |
| A — `setInterns(...)` | Wiring/context | Repository | Storing an entity is state persistence. |
| B — `fetch` in `InternCard` | UI component | Repository or data hook | A component should render data, not manage request lifecycle. |
| C — JSX in `score-utils.ts` | Utility/service | UI component | JSX and styling are presentation concerns. |
| D — filtering in context | Wiring/context | Service | Case-insensitive filtering is a reusable domain rule. |

**Question: How many concerns are in Snippet A, and which needs the most test setup?**

**Answer:** There are four: validation, ID generation, score normalization, and persistence. ID generation needs the most setup if it depends on the system clock; injecting `generateId` makes it deterministic.

## Section 2 — Building the service layer

### Task 2.1 — `intern-service.ts`

**Question: Does the service layer contain the required business functions and focused tests?**

**Answer:** Yes. `src/services/intern-service.ts` contains:

- `createIntern` — injects IDs, trims names, rounds scores, and rejects invalid form data.
- `validateInternForm` — returns an error string or `null`.
- `calculateAverageScore` — returns a rounded average or `0`.
- `getScoreLabel` — returns `Pass` at 50 or above, otherwise `Fail`.
- `filterInterns` — matches name or role without case sensitivity.

`src/test/intern-service.test.ts` covers every requested case. The Arrange sections use only small object literals. No service test needs `vi.mock`, `renderHook`, or `render`.

### Task 2.2 — Purity check

**Question: Does `intern-service.ts` import React, and why must it not?**

**Answer:** No. The React-import check produces no matches. Without React dependencies, business rules remain fast, deterministic, and directly testable. If the service imported React, tests could require a renderer or hook environment, creating unnecessary setup and coupling.

## Section 3 — Building the repository layer

### Task 3.1 — `useInternRepository`

**Question: Does the repository manage state only, and do its tests cover all seven requested behaviours?**

**Answer:** Yes. `useInternRepository` stores completed `Intern` objects and exposes `add`, `remove`, `update`, and `replace`. Its seven core tests cover: empty state, one add, two adds, removal by ID, unknown-ID removal, matching update, and preserving other interns during an update.

**Question: Do repository tests use `vi.mock`, and how do repository and service testing differ?**

**Answer:** No repository test uses `vi.mock`, because it has no remote dependencies. Repository tests use `renderHook` and `act` because they test React state. Service tests are simpler because they call pure functions directly without React setup.

### Task 3.2 — Separation check

**Question: Does the repository validate forms?**

**Answer:** No. `add` accepts any completed `Intern`.

**Question: Does the repository generate IDs?**

**Answer:** No. It stores the ID supplied by the caller.

**Question: Does the repository calculate averages?**

**Answer:** No. Averages are calculated by `intern-service.ts`.

## Section 4 — Wiring layers together

### Task 4.1 — `InternProvider`

**Question: How is `InternProvider` refactored, and how many lines did it save?**

**Answer:** The provider wires services and the repository: it creates an intern with `createIntern`, stores it through `repository.add`, and exposes a service-derived average. It is now **50 lines**, down from **102 lines** before the refactor.

**Question: Can ID generation change without editing `intern-context.tsx`?**

**Answer:** Yes. Change the default strategy in `intern-service.ts`, or inject a different `generateId` into the provider. The wiring remains unchanged.

### Task 4.2 — Direction rule

**Question: Do dependencies flow downward only?**

**Answer:** Yes.

- `intern-context.tsx` imports the repository and service layers: allowed.
- `intern-service.ts` does not import the repository: correct.
- `intern-repository.ts` does not import the service: correct.
- `SummaryBar.tsx` does not import the service: correct.

**Question: Should a presentational component call a service directly, and what is the testing effect?**

**Answer:** No. `SummaryBarContainer` calls the service and passes values as props to `SummaryBar`. This makes `SummaryBar` easy to test by rendering plain props, while service behavior stays in pure-function tests.

## Section 5 — Recognising violations in the codebase

### Task 5.1 — Audit

**Question: Is each file in the correct layer?**

| File | Expected layer | Actual concerns | Correct? |
|---|---|---|---|
| `components/SummaryBar.tsx` | UI | Renders summary props and sorted scores | Yes |
| `components/AddInternForm.tsx` | UI | Renders fields and binds handlers | Yes |
| `components/InternCard.tsx` | UI | Renders an intern card from props | Yes |
| `hooks/useInternForm.ts` | Coordination hook | Form state, validation, injected submit action | Yes |
| `hooks/useInternSearch.ts` | Coordination hook | Search state plus service filtering/statistics | Yes |
| `contexts/intern-context.tsx` | Wiring | Connects service, repository, and context consumers | Yes |
| `services/intern-service.ts` | Service | Pure intern business rules | Yes |
| `repositories/intern-repository.ts` | Repository | State storage and persistence | Yes |

**Question: Which layer does `useInternForm` belong to?**

**Answer:** It is a **coordination hook** between the UI and service layers. It is neither a service nor a repository.

### Task 5.2 — Final `useInternForm` check

**Question: Does `useInternForm` call service validation rather than inline validation?**

**Answer:** Yes. It calls `validateInternForm` from `intern-service.ts`.

**Question: Does it call an injected `addIntern` function rather than import context?**

**Answer:** Yes. `AddInternForm` injects the context action into the hook.

**Question: Does it contain fetch calls or direct writes to the intern list?**

**Answer:** No. It only owns form state and coordinates validation/submission.

## Section 6 — Architecture map

### Task 6.1 — Dependency diagram

**Question: What is the completed dependency diagram, and does any arrow point upward?**

```text
AddInternForm
  -> useInternForm (coordination hook)
      -> validateInternForm (service)
      -> addIntern (injected from InternProvider)
          -> createIntern (service)
          -> repository.add (repository)
              -> React state

SummaryBarContainer
  -> useInterns (context)
  -> calculateAverageScore and sortInternsByScore (service)
  -> SummaryBar (presentational UI props)

InternProvider
  -> useInternRepository
      -> React state and localStorage persistence
  -> createIntern and calculateAverageScore (service)
```

**Answer:** No arrow points upward. Services and repositories never import context or components, so there is no circular dependency.

### Task 6.2 — One-sentence test revisited

**Question: Did each file improve, and which remains hardest to describe?**

**Answer:** Yes. Every target file now has a focused one-sentence responsibility. `useInternForm` remains the hardest because it bridges state, validation, and submission; the name *coordination hook* describes that role clearly.

## Explore activities

### Explore 1 — Sorting rule

**Question: Add `sortInternsByScore(interns, order)`, write three tests, use it in `SummaryBarContainer`, and state whether any other layer changed.**

**Answer:** Completed. `intern-service.ts` now exports `sortInternsByScore` without mutating the input. Three tests verify ascending order and immutability, descending order, and one-item input. `SummaryBarContainer` requests descending order and passes the sorted interns to `SummaryBar` for display. Only the service, its tests, container, and presentational props changed; the provider and repository did not.

### Explore 2 — Persistence

**Question: Persist interns in `localStorage`. Did the service layer or components need changes, and why?**

**Answer:** Completed. `useInternRepository` now reads `intern-dashboard.interns` on startup and writes whenever the list changes. Tests verify loading and saving. The service layer did not change because persistence is not a business rule. No component needed changes because components already receive intern data through context.

### Explore 3 — Defensive creation validation

**Question: Validate inside `createIntern` and throw for invalid forms. Is this the right design, and what are the tradeoffs?**

**Answer:** Completed. `createIntern` throws the service validation message when given invalid form data. This is useful as a defensive boundary: every caller is protected, including future callers that do not use the form hook. The tradeoff is that UI validation still needs a non-throwing path to display a friendly error before submission, so `useInternForm` continues to call `validateInternForm` first. The small duplication is intentional because the responsibilities differ: user feedback versus invariant enforcement.

### Explore 4 — Coverage

**Question: Does the service layer have higher coverage than the original context, and why?**

**Answer:** The latest report is **89.84% statements** and **90.82% lines** overall. The pure service functions are exercised directly with focused tests, so they are easier to cover comprehensively than the old context, which mixed effects, state, timing, and business rules. A precise before/after percentage for the original context was not recorded, but the test setup is materially smaller and more direct after extraction.

## Submission

-  Section 1 — One-sentence descriptions and all four violations answered.
-  Section 2 — Service layer and tests created; no React imports.
-  Section 3 — Repository created; seven requested behaviours tested; no business rules.
-  Section 4 — Provider refactored; dependency direction verified.
-  Section 5 — Audit completed; `useInternForm` is a coordination hook.
-  Section 6 — Architecture diagram and reflection completed.
-  `npm run test:run`: **27 files, 90 tests passed**.
-  `npm run test:e2e`: **71 tests passed**.
-  `npm run test:coverage`: **89.84% statements, 90.82% lines**.
-  `npm run build`: passed.
