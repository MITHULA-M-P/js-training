// Code Smell Audit — intern-validation.ts
// Smell 1: Magic numbers — minimum and maximum score values should use named constants.
// Smell 2: Repeated validation messages — error strings should be extracted as constants.
// Smell 3: Multiple validation rules in one function — acceptable for a validation utility but could grow over time.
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
// Highest priority smell:
// Magic numbers should be replaced with named constants because changing
// the valid score range would otherwise require updating multiple locations.