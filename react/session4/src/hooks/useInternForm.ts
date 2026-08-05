// Code Smell Audit — useInternForm.ts
// Smell 1: Mixed responsibilities — manages form state, validation, and submission.
// Smell 2: Magic string — 'score' and 'checkbox' appear directly in handleChange().
// Smell 3: Complex conditional — nested ternary operator inside handleChange() reduces readability.
import { useState, type ChangeEvent } from 'react'
import { validateInternForm } from '../services/intern-service'
import type { InternFormState } from '../types/intern'
import { assert } from '../utils/assert'

// Silent failure audit — useInternForm.ts
// Previous risk: submit returned silently when addIntern was missing.

interface UseInternFormReturn {
  form: InternFormState
  error: string
  handleChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void
  handleReset: () => void
  isValid: () => boolean
  submit: () => void
}

const initialForm: InternFormState = {
  name: '',
  score: 0,
  isPresent: true,
  role: 'Frontend',
}

function useInternForm(
  addIntern?: (form: InternFormState) => void
): UseInternFormReturn {
  const [form, setForm] = useState<InternFormState>(initialForm)
  const [error, setError] = useState<string>('')

 function handleChange(
  e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
): void {
  const { name, value, type } = e.target;

  setError(''); // Add this line

  setForm(prev => ({
    ...prev,
    [name]:
      type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : name === 'score'
          ? Number(value)
          : value,
  }));
}

  function handleReset(): void {
    setForm(initialForm)
    setError('')
  }

function isValid(): boolean {
  const validationError = validateInternForm(form)

  if (validationError) {
    setError(validationError)
    return false
  }

  setError('')
  return true
}

  function submit(): void {
    assert(
      typeof addIntern === 'function',
      `useInternForm.submit: expected addIntern callback, got: ${typeof addIntern}`
    )
    if (!isValid()) return

    addIntern(form)
    handleReset()
  }

  return {
    form,
    error,
    handleChange,
    handleReset,
    isValid,
    submit,
  }
}

// Defining a return type interface makes the custom hook easier to
// understand and provides strong type checking for every component
// that uses this hook.

export default useInternForm

// Highest-risk pattern: a missing callback used to make a valid submit appear successful.
// Highest priority smell:
// The nested conditional inside handleChange() should be refactored first because
// it is the hardest part of the hook to read and maintain.