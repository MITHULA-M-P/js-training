import { afterEach, expect, test, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllGlobals()
})

test('loads interns from API', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    json: async () => [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }],
  }))

  const response = await fetch('/api/interns')

  const data = await response.json()

  expect(data).toHaveLength(4)
})

/*
FIRST Principles Violated:
Fast and Repeatable

The test depends on a running API server and network.
It may fail in CI or on another machine.
*/
