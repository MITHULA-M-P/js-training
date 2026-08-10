import type { Intern, InternFormState } from '../types/intern'
import { assert } from '../utils/assert'

// Business rule constants
export const MIN_SCORE = 0
export const MAX_SCORE = 100
export const PASSING_SCORE = 50

export const NAME_REQUIRED = 'Name is required'
export const SCORE_RANGE_ERROR = 'Score must be between 0 and 100'

// Pure business rules for the intern domain.
// This layer contains no React imports.
export function createIntern(
  form: InternFormState,
  generateId: () => number = Date.now
): Intern {
  const validationError = validateInternForm(form)

  if (validationError) {
    throw new Error(
      `createIntern: expected valid form, got: ${JSON.stringify(form)}; ${validationError}`
    )
  }

  return {
    id: generateId(),
    name: form.name.trim(),
    score: Math.round(form.score),
    isPresent: form.isPresent,
    role: form.role,
  }
}

export function validateInternForm(
  form: InternFormState
): string | null {
  assert(
    form !== null && typeof form === 'object',
    `validateInternForm: expected form object, got: ${
      form === null ? 'null' : typeof form
    }`
  )

  assert(
    typeof form.name === 'string',
    `validateInternForm: expected name string, got: ${typeof form.name}`
  )

  assert(
    typeof form.score === 'number' &&
      Number.isFinite(form.score),
    `validateInternForm: expected finite score number, got: ${String(
      form.score
    )}`
  )

  assert(
    typeof form.role === 'string' &&
      form.role.trim().length > 0,
    `validateInternForm: expected non-empty role string, got: ${JSON.stringify(
      form.role
    )}`
  )

  if (!form.name.trim()) {
    return NAME_REQUIRED
  }

  if (
    form.score < MIN_SCORE ||
    form.score > MAX_SCORE
  ) {
    return SCORE_RANGE_ERROR
  }

  return null
}

export function calculateAverageScore(
  interns: Intern[]
): number {
  if (interns.length === 0) {
    return 0
  }

  const total = interns.reduce(
    (sum, intern) => sum + intern.score,
    0
  )

  return Math.round(total / interns.length)
}

export function getScoreLabel(
  score: number
): 'Pass' | 'Fail' {
  return score >= PASSING_SCORE
    ? 'Pass'
    : 'Fail'
}

export function filterInterns(
  interns: Intern[],
  query: string
): Intern[] {
  const term = query.trim().toLowerCase()

  if (!term) {
    return interns
  }

  return interns.filter(
    intern =>
      intern.name
        .toLowerCase()
        .includes(term) ||
      intern.role
        .toLowerCase()
        .includes(term)
  )
}

export function sortInternsByScore(
  interns: Intern[],
  order: 'asc' | 'desc'
): Intern[] {
  const direction =
    order === 'asc' ? 1 : -1

  const result = [...interns].sort(
    (left, right) =>
      direction * (left.score - right.score)
  )

  const isSorted = result.every(
    (intern, index) =>
      index === 0 ||
      direction *
        (result[index - 1].score - intern.score) <=
        0
  )

  assert(
    isSorted,
    `sortInternsByScore: expected ${order} scores, got: ${JSON.stringify(
      result
    )}`
  )

  return result
}