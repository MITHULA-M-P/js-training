import { useState, type ChangeEvent } from 'react'
import { validateInternForm } from '../utils/intern-validation'
import type { Intern } from '../utils/intern-utils'

interface InternFormState {
  name: string
  score: number
  isPresent: boolean
  role: string
}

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
  addIntern?: (intern: Omit<Intern, 'id'>) => void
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
  const validationError = validateInternForm(
    form.name,
    form.score
  )

  if (validationError) {
    setError(validationError)
    return false
  }

  setError('')
  return true
}

  function submit(): void {
    if (!isValid() || !addIntern) return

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
