import { test, expect } from 'vitest'

// Pure function
function addItem(cart: string[], item: string): string[] {
  return [...cart, item]
}

// Pure function
function removeItem(cart: string[], item: string): string[] {
  return cart.filter(i => i !== item)
}

test('cart starts empty', () => {
  const cart: string[] = []
  expect(cart).toHaveLength(0)
})

test('can add an item', () => {
  const cart: string[] = []

  const result = addItem(cart, 'Rahul')

  expect(result).toHaveLength(1)
})

test('can add two items', () => {
  let cart: string[] = []

  cart = addItem(cart, 'Rahul')
  cart = addItem(cart, 'Priya')

  expect(cart).toHaveLength(2)
})

test('can remove an item', () => {
  const cart = ['Rahul', 'Priya']

  expect(removeItem(cart, 'Rahul')).toEqual(['Priya'])
})

test('cart is empty again', () => {
  const cart: string[] = []

  expect(cart).toHaveLength(0)
})

/*
FIRST Principles:
- Fast ✅
- Independent ✅
- Repeatable ✅
- Self-validating ✅
- Timely ✅

The fixed version avoids shared global state.
Each test creates its own cart, so tests do not affect one another.
*/
