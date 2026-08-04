import { validateInternForm as validate } from '../services/intern-service'

// Compatibility wrapper for the earlier two-argument utility API.
export function validateInternForm(name: string, score: number): string | null {
  return validate({ name, score, isPresent: true, role: 'Frontend' })
}
