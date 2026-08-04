import { validateInternForm as validate } from '../services/intern-service'

// Silent failure audit — intern-validation.ts
// The legacy wrapper supplies display-only fields; all required validation occurs in the service.

// Compatibility wrapper for the earlier two-argument utility API.
export function validateInternForm(name: string, score: number): string | null {
  return validate({ name, score, isPresent: true, role: 'Frontend' })
}

// Highest-risk pattern: callers should prefer the service API to avoid relying on this legacy wrapper.
