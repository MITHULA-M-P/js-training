// Code Smell Audit — intern-context.tsx
// Smell 1: Mixed responsibilities — manages context, state, data loading, and CRUD operations.
// Smell 2: Long function — InternProvider performs multiple unrelated tasks.
// Smell 3: Hardcoded sample data — initial intern data is embedded directly in the provider.
// Smell 4: Magic number — loading delay (800) is hardcoded.
// Smell 5: Duplicate object structure — repeated intern object literals reduce maintainability.
import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { useInternRepository } from '../repositories/intern-repository'
import {
  calculateAverageScore,
  createIntern,
} from '../services/intern-service'
import type { Intern, InternFormState } from '../types/intern'

// Silent failure audit — intern-context.tsx
// Previous risk: seed data was stored without runtime validation at the context boundary.
export type { Intern } from '../types/intern'

interface InternContextType {
  interns: Intern[]
  isLoading: boolean
  averageScore: number
  addIntern: (form: InternFormState) => void
  removeIntern: (id: number) => void
}

interface InternProviderProps {
  children: ReactNode
  generateId?: () => number
}

const initialInterns: Intern[] = [
  { id: 1, name: 'Rahul', score: 92, role: 'Frontend', isPresent: true },
  { id: 2, name: 'Priya', score: 78, role: 'Backend', isPresent: true },
  { id: 3, name: 'Amit', score: 45, role: 'Frontend', isPresent: false },
  { id: 4, name: 'Sneha', score: 95, role: 'Fullstack', isPresent: true },
]

const InternContext = createContext<InternContextType | null>(null)

export function validateInternResponse(data: unknown): Intern[] {
  if (!Array.isArray(data)) {
    throw new Error(
      `validateInternResponse: expected array, got: ${data === null ? 'null' : typeof data}`
    )
  }

  return data.map((item, index) => {
    if (!item || typeof item !== 'object') {
      throw new Error(
        `validateInternResponse: expected item[${index}] object, got: ${item === null ? 'null' : typeof item}`
      )
    }

    const candidate = item as Record<string, unknown>
    if (typeof candidate.id !== 'number') {
      throw new Error(`validateInternResponse: expected item[${index}].id number, got: ${typeof candidate.id}`)
    }
    if (typeof candidate.name !== 'string' || !candidate.name.trim()) {
      throw new Error(`validateInternResponse: expected item[${index}].name non-empty string, got: ${JSON.stringify(candidate.name)}`)
    }
    if (typeof candidate.score !== 'number' || candidate.score < 0 || candidate.score > 100) {
      throw new Error(`validateInternResponse: expected item[${index}].score in 0–100, got: ${String(candidate.score)}`)
    }
    if (typeof candidate.role !== 'string' || !candidate.role.trim()) {
      throw new Error(`validateInternResponse: expected item[${index}].role non-empty string, got: ${JSON.stringify(candidate.role)}`)
    }
    if (typeof candidate.isPresent !== 'boolean') {
      throw new Error(`validateInternResponse: expected item[${index}].isPresent boolean, got: ${typeof candidate.isPresent}`)
    }

    return candidate as unknown as Intern
  })
}

// Wiring layer: it connects pure services with repository state for the UI.
export function InternProvider({
  children,
  generateId = Date.now,
}: InternProviderProps) {
  const repository = useInternRepository()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (repository.interns.length === 0) {
        repository.replace(validateInternResponse(initialInterns))
      } else {
        repository.finishLoading()
      }
    }, 800)
    return () => window.clearTimeout(timer)
  }, [])

  const value: InternContextType = {
    interns: repository.interns,
    isLoading: repository.isLoading,
    averageScore: calculateAverageScore(repository.interns),
    addIntern: form => repository.add(createIntern(form, generateId)),
    removeIntern: repository.remove,
  }

  return <InternContext.Provider value={value}>{children}</InternContext.Provider>
}

export function useInterns(): InternContextType {
  const context = useContext(InternContext)
  if (!context) {
    throw new Error('useInterns: expected an InternProvider ancestor, got: no context')
  }

  return context
}

// Highest-risk pattern: unvalidated external data would otherwise reach shared state and fail later.
// Highest priority smell:
// Mixed responsibilities should be addressed first because the provider currently
// handles state management, data initialization, and business operations.
// Splitting these responsibilities makes the file easier to understand and test.