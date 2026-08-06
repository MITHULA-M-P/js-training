import { useEffect, useState } from 'react'
import type { Intern } from '../types/intern'

const STORAGE_KEY = 'intern-dashboard.interns'

function readStoredInterns(): Intern[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) as Intern[] : []
  } catch (error) {
    throw new Error(
      `readStoredInterns: expected valid JSON in ${STORAGE_KEY}, got: ${(error as Error).message}`
    )
  }
}

// State storage only: validation and intern creation belong to the service.
export function useInternRepository() {
  const [interns, setInterns] = useState<Intern[]>(readStoredInterns)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(interns))
  }, [interns])

  const add = (intern: Intern): void =>
    setInterns(previous => [...previous, intern])

  const remove = (id: number): void =>
    setInterns(previous => previous.filter(intern => intern.id !== id))

  const update = (intern: Intern): void =>
    setInterns(previous =>
      previous.map(current => current.id === intern.id ? intern : current)
    )

  const replace = (nextInterns: Intern[]): void => {
    setInterns(nextInterns)
    setIsLoading(false)
  }

  const finishLoading = (): void => setIsLoading(false)

  return { interns, isLoading, add, remove, update, replace, finishLoading }
}
