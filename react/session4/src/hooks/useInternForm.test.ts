import { renderHook, act } from '@testing-library/react'
import useInternForm from './useInternForm'
import { test, expect } from 'vitest'

test('initial state is empty', () => {
  const { result } = renderHook(() => useInternForm())

  expect(result.current.form.name).toBe('')
  expect(result.current.form.score).toBe(0)
})

test('validation fails for empty name', () => {
  const { result } = renderHook(() => useInternForm())

  let valid = false

  act(() => {
    valid = result.current.isValid()
  })

  expect(valid).toBe(false)
  expect(result.current.error).toBe('Name is required')
})

test('reset clears the form', () => {
  const { result } = renderHook(() => useInternForm())

  act(() => {
    result.current.handleReset()
  })

  expect(result.current.form.name).toBe('')
  expect(result.current.error).toBe('')
})