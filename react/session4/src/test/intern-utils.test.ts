import { describe, it, expect } from 'vitest'
import { filterInterns } from '../utils/intern-utils'

const interns = [
  {
    id: 1,
    name: 'Rahul',
    score: 92,
    role: 'Frontend',
    isPresent: true,
  },
  {
    id: 2,
    name: 'Priya',
    score: 78,
    role: 'Backend',
    isPresent: true,
  },
  {
    id: 3,
    name: 'Amit',
    score: 45,
    role: 'Frontend',
    isPresent: false,
  },
]

describe('filterInterns', () => {
  it('returns all interns when search is empty', () => {
    expect(filterInterns(interns, '')).toHaveLength(3)
  })

  it('filters by name (case-insensitive)', () => {
    expect(filterInterns(interns, 'rahul')).toHaveLength(1)
  })

  it('filters by role (case-insensitive)', () => {
    expect(filterInterns(interns, 'frontend')).toHaveLength(2)
  })

  it('returns empty array when no match exists', () => {
    expect(filterInterns(interns, 'xyz')).toEqual([])
  })

  it('matches either name or role', () => {
    expect(filterInterns(interns, 'backend')[0].name).toBe('Priya')
  })
})

/*
Pure function benefits:
- No React
- No hooks
- No mocks
- No providers
- Fast and repeatable
*/