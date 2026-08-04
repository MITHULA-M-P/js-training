import { describe, it, expect } from 'vitest'
import { generateInternId } from '../utils/generate-id'

describe('generateInternId', () => {
  it('creates the expected ID with injected values', () => {
    const id = generateInternId(
      () => 12345,
      () => 0.6789
    )

    expect(id).toBe('intern-12345-0.6789')
  })

  it('returns identical IDs with identical inputs', () => {
    const now = () => 999
    const random = () => 0.5

    const id1 = generateInternId(now, random)
    const id2 = generateInternId(now, random)

    expect(id1).toBe(id2)
  })
})
// Pattern: Hard-coded dependency
// Violates: Repeatable
// Fix: Inject Date.now() and Math.random()

// Pattern: Hard-coded dependency
// Violates: Independent
// Fix: Inject analytics client

// Pattern: Does too many things / Side effects
// Violates: Fast, Independent
// Fix:
// 1. Pure payload builder
// 2. Inject fetch()
// 3. Move navigation and localStorage to the caller

// Pattern: Global mutable state
// Violates: Independent
// Fix: Remove module-level variable and pass state as a parameter