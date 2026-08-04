import { useMemo, useState } from 'react'
import {
  calculateAverageScore,
  filterInterns,
} from '../services/intern-service'
import type { Intern } from '../types/intern'

// Silent failure audit — useInternSearch.ts
// No silent error defaults, swallowed exceptions, or ambiguous error returns were found.

interface UseInternSearchReturn {
  search: string
  setSearch: (value: string) => void
  filtered: Intern[]
  stats: {
    total: number
    present: number
    avg: number
  }
}

function useInternSearch(interns: Intern[]): UseInternSearchReturn {
  const [search, setSearch] = useState<string>('')

  const filtered = useMemo(
  () => filterInterns(interns, search),
  [interns, search]
)

  const stats = useMemo(
    () => ({
      total: interns.length,
      present: interns.filter(i => i.isPresent).length,
      avg: calculateAverageScore(interns),
    }),
    [interns]
  )

  return {
    search,
    setSearch,
    filtered,
    stats,
  }
}

// Explore:
// Without useMemo, filtering runs on every component re-render.
// With useMemo, the filtered list is recalculated only when
// 'interns' or 'search' changes, improving performance.

export default useInternSearch

// Highest-risk pattern: none currently; invalid intern data is rejected at the service boundary.
