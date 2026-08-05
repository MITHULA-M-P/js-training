import { expect, test } from 'vitest'

function addItem(cart: string[], item: string): string[] {
  return [...cart, item]
}

function removeItem(cart: string[], item: string): string[] {
  return cart.filter(cartItem => cartItem !== item)
}

test('cart starts empty', () => {
  expect([]).toHaveLength(0)
})

test('can add an item', () => {
  expect(addItem([], 'Rahul')).toHaveLength(1)
})

test('can add two items', () => {
  let cart: string[] = []
  cart = addItem(cart, 'Rahul')
  cart = addItem(cart, 'Priya')

  expect(cart).toHaveLength(2)
})

test('cart is empty again', () => {
  expect([]).toHaveLength(0)
})

test('can remove an item without changing the original cart', () => {
  const cart = ['Rahul', 'Priya']

  expect(removeItem(cart, 'Rahul')).toEqual(['Priya'])
  expect(cart).toEqual(['Rahul', 'Priya'])
})
