import type { Intern, InternFormState } from '../types/intern'

// Pure business rules for the intern domain. This layer has no React imports.
export function createIntern(
  form: InternFormState,
  generateId: () => number = Date.now
): Intern {
  const validationError = validateInternForm(form)
  if (validationError) throw new Error(validationError)

  return {
    id: generateId(),
    name: form.name.trim(),
    score: Math.round(form.score),
    isPresent: form.isPresent,
    role: form.role,
  }
}

export function validateInternForm(form: InternFormState): string | null {
  if (!form.name.trim()) return 'Name is required'
  if (form.score < 0 || form.score > 100) {
    return 'Score must be between 0 and 100'
  }

  return null
}

export function calculateAverageScore(interns: Intern[]): number {
  if (interns.length === 0) return 0

  const total = interns.reduce((sum, intern) => sum + intern.score, 0)
  return Math.round(total / interns.length)
}

export function getScoreLabel(score: number): 'Pass' | 'Fail' {
  return score >= 50 ? 'Pass' : 'Fail'
}

export function filterInterns(interns: Intern[], query: string): Intern[] {
  const term = query.trim().toLowerCase()
  if (!term) return interns

  return interns.filter(
    intern =>
      intern.name.toLowerCase().includes(term) ||
      intern.role.toLowerCase().includes(term)
  )
}

export function sortInternsByScore(
  interns: Intern[],
  order: 'asc' | 'desc'
): Intern[] {
  const direction = order === 'asc' ? 1 : -1
  return [...interns].sort((left, right) => direction * (left.score - right.score))
}
