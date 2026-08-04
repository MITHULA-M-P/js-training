import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { useInternRepository } from '../repositories/intern-repository'
import {
  calculateAverageScore,
  createIntern,
} from '../services/intern-service'
import type { Intern, InternFormState } from '../types/intern'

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

// Wiring layer: it connects pure services with repository state for the UI.
export function InternProvider({
  children,
  generateId = Date.now,
}: InternProviderProps) {
  const repository = useInternRepository()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (repository.interns.length === 0) {
        repository.replace(initialInterns)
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
  if (!context) throw new Error('useInterns must be used inside InternProvider')

  return context
}
