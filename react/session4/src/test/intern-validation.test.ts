import { describe, it, expect } from 'vitest'
import { validateInternForm } from '../utils/intern-validation'

describe('validateInternForm', () => {
  it('returns error when name is empty', () => {
    expect(validateInternForm('', 90)).toBe('Name is required')
  })

  it('returns error when name is whitespace', () => {
    expect(validateInternForm('   ', 90)).toBe('Name is required')
  })

  it('returns error when score is above 100', () => {
    expect(validateInternForm('Rahul', 101))
      .toBe('Score must be between 0 and 100')
  })

  it('returns error when score is below 0', () => {
    expect(validateInternForm('Rahul', -1))
      .toBe('Score must be between 0 and 100')
  })

  it('returns null for valid data', () => {
    expect(validateInternForm('Rahul', 92)).toBeNull()
  })

  it('accepts score 0', () => {
    expect(validateInternForm('Rahul', 0)).toBeNull()
  })

  it('accepts score 100', () => {
    expect(validateInternForm('Rahul', 100)).toBeNull()
  })
})

/*
Compared to testing the hook:
- No renderHook
- No React state
- No Provider
- No mocks

Only input → output.
*/
