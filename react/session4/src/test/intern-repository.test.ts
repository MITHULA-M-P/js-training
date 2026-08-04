import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, test } from 'vitest'
import { useInternRepository } from '../repositories/intern-repository'
import type { Intern } from '../types/intern'

const RAHUL: Intern = { id: 1, name: 'Rahul', score: 92, isPresent: true, role: 'Frontend' }
const PRIYA: Intern = { id: 2, name: 'Priya', score: 78, isPresent: false, role: 'Backend' }

afterEach(() => {
  window.localStorage.clear()
})

describe('useInternRepository', () => {
  test('starts with an empty list', () => {
    const { result } = renderHook(useInternRepository)
    expect(result.current.interns).toEqual([])
  })

  test('adds an intern to the list', () => {
    const { result } = renderHook(useInternRepository)
    act(() => result.current.add(RAHUL))
    expect(result.current.interns).toEqual([RAHUL])
  })

  test('adds two interns', () => {
    const { result } = renderHook(useInternRepository)
    act(() => {
      result.current.add(RAHUL)
      result.current.add(PRIYA)
    })
    expect(result.current.interns).toEqual([RAHUL, PRIYA])
  })

  test('removes an intern by id', () => {
    const { result } = renderHook(useInternRepository)
    act(() => {
      result.current.add(RAHUL)
      result.current.add(PRIYA)
      result.current.remove(RAHUL.id)
    })
    expect(result.current.interns).toEqual([PRIYA])
  })

  test('does nothing when removing an unknown id', () => {
    const { result } = renderHook(useInternRepository)
    act(() => {
      result.current.add(RAHUL)
      result.current.remove(999)
    })
    expect(result.current.interns).toEqual([RAHUL])
  })

  test('updates the matching intern', () => {
    const { result } = renderHook(useInternRepository)
    const updatedRahul = { ...RAHUL, score: 100 }
    act(() => {
      result.current.add(RAHUL)
      result.current.update(updatedRahul)
    })
    expect(result.current.interns).toEqual([updatedRahul])
  })

  test('does not affect other interns when updating', () => {
    const { result } = renderHook(useInternRepository)
    const updatedRahul = { ...RAHUL, score: 100 }
    act(() => {
      result.current.add(RAHUL)
      result.current.add(PRIYA)
      result.current.update(updatedRahul)
    })
    expect(result.current.interns).toEqual([updatedRahul, PRIYA])
  })

  test('loads interns saved in localStorage', () => {
    window.localStorage.setItem('intern-dashboard.interns', JSON.stringify([RAHUL]))

    const { result } = renderHook(useInternRepository)

    expect(result.current.interns).toEqual([RAHUL])
  })

  test('persists intern changes to localStorage', () => {
    const { result } = renderHook(useInternRepository)
    act(() => result.current.add(RAHUL))

    expect(JSON.parse(window.localStorage.getItem('intern-dashboard.interns') ?? '[]')).toEqual([RAHUL])
  })
})
