import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import useInternForm from '../hooks/useInternForm'

describe('useInternForm', () => {
  it('calls addIntern with valid data', () => {
    const addIntern = vi.fn()

    const { result } = renderHook(() =>
      useInternForm(addIntern)
    )

    act(() => {
      result.current.handleChange({
        target: {
          name: 'name',
          value: 'Rahul',
          type: 'text',
        },
      } as any)

      result.current.handleChange({
        target: {
          name: 'score',
          value: '92',
          type: 'number',
        },
      } as any)
    })

    act(() => {
      result.current.submit()
    })

    expect(addIntern).toHaveBeenCalled()
  })

  it('does not call addIntern when validation fails', () => {
    const addIntern = vi.fn()

    const { result } = renderHook(() =>
      useInternForm(addIntern)
    )

    act(() => {
      result.current.submit()
    })

    expect(addIntern).not.toHaveBeenCalled()
  })
})