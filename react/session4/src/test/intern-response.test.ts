import { expect, test } from 'vitest'
import { validateInternResponse } from '../contexts/intern-context'

test('accepts a valid intern response', () => {
  expect(validateInternResponse([
    { id: 1, name: 'Rahul', score: 92, role: 'Frontend', isPresent: true },
  ])).toHaveLength(1)
})

test('throws before state can receive malformed response data', () => {
  expect(() => validateInternResponse([{ id: 1, name: 'Rahul', score: 150 }]))
    .toThrow('validateInternResponse: expected item[0].score in 0–100, got: 150')
})

test('throws when the response is not an array', () => {
  expect(() => validateInternResponse({})).toThrow(
    'validateInternResponse: expected array, got: object'
  )
})
