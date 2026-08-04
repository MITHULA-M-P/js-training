import { describe, expect, test } from 'vitest'
import {
  calculateAverageScore,
  createIntern,
  filterInterns,
  getScoreLabel,
  sortInternsByScore,
  validateInternForm,
} from '../services/intern-service'
import type { Intern, InternFormState } from '../types/intern'

const FORM: InternFormState = {
  name: 'Rahul',
  score: 92,
  isPresent: true,
  role: 'Frontend',
}

const INTERNS: Intern[] = [
  { id: 1, name: 'Rahul', score: 92, isPresent: true, role: 'Frontend' },
  { id: 2, name: 'Priya', score: 78, isPresent: false, role: 'Backend' },
  { id: 3, name: 'Amit', score: 45, isPresent: true, role: 'Frontend' },
]

describe('intern service', () => {
  test('creates an intern with a generated id, trimmed name, and rounded score', () => {
    expect(createIntern({ ...FORM, name: ' Rahul ', score: 92.6 }, () => 10)).toEqual({
      ...FORM,
      id: 10,
      name: 'Rahul',
      score: 93,
    })
  })

  test('rejects invalid forms when creating an intern', () => {
    expect(() => createIntern({ ...FORM, name: ' ' })).toThrow('Name is required')
  })

  test('validates required names and score bounds', () => {
    expect(validateInternForm({ ...FORM, name: ' ' })).toBe('Name is required')
    expect(validateInternForm({ ...FORM, score: 101 })).toBe('Score must be between 0 and 100')
    expect(validateInternForm(FORM)).toBeNull()
  })

  test('fails fast when the form itself is missing', () => {
    expect(() => validateInternForm(undefined as never)).toThrow(
      'Assertion failed: validateInternForm: expected form object, got: undefined'
    )
  })

  test('fails fast when name is not a string', () => {
    expect(() => validateInternForm({ ...FORM, name: 42 } as never)).toThrow(
      'Assertion failed: validateInternForm: expected name string, got: number'
    )
  })

  test('fails fast when score is not a finite number', () => {
    expect(() => validateInternForm({ ...FORM, score: Number.NaN })).toThrow(
      'Assertion failed: validateInternForm: expected finite score number, got: NaN'
    )
  })

  test('returns a validation error for scores below and above the allowed range', () => {
    expect(validateInternForm({ ...FORM, score: -1 })).toBe('Score must be between 0 and 100')
    expect(validateInternForm({ ...FORM, score: 101 })).toBe('Score must be between 0 and 100')
  })

  test('calculates rounded averages and handles an empty list', () => {
    expect(calculateAverageScore([])).toBe(0)
    expect(calculateAverageScore(INTERNS)).toBe(72)
    expect(calculateAverageScore([{ ...INTERNS[0], score: 90 }, { ...INTERNS[1], score: 91 }])).toBe(91)
  })

  test('labels scores at the pass boundary', () => {
    expect(getScoreLabel(50)).toBe('Pass')
    expect(getScoreLabel(49)).toBe('Fail')
    expect(getScoreLabel(100)).toBe('Pass')
  })

  test('filters by name or role without case sensitivity', () => {
    expect(filterInterns(INTERNS, '')).toEqual(INTERNS)
    expect(filterInterns(INTERNS, 'rahul')).toEqual([INTERNS[0]])
    expect(filterInterns(INTERNS, 'BACKEND')).toEqual([INTERNS[1]])
  })

  test('sorts scores in ascending order without mutating the input', () => {
    expect(sortInternsByScore(INTERNS, 'asc').map(intern => intern.score)).toEqual([45, 78, 92])
    expect(INTERNS.map(intern => intern.score)).toEqual([92, 78, 45])
  })

  test('sorts scores in descending order', () => {
    expect(sortInternsByScore(INTERNS, 'desc').map(intern => intern.score)).toEqual([92, 78, 45])
  })

  test('keeps a one-item list unchanged when sorting', () => {
    expect(sortInternsByScore([INTERNS[0]], 'asc')).toEqual([INTERNS[0]])
  })
})
