import { describe, expect, it } from 'vitest'
import {
  createOrder,
  getOrderItemCount,
  getOrderTotal,
  makeOrderNumber,
} from './order'
import type { Book, CartLine, Customer } from './types'

const book: Book = {
  id: 'book-1',
  title: 'Тестовая книга',
  author: 'Тестовый автор',
  description: 'Описание',
  price: 900,
  oldPrice: 1000,
  genres: ['Роман'],
  rating: 4.5,
  inStock: true,
  pages: 100,
  year: 2020,
  cover: '#000000',
}

const line: CartLine = { book, quantity: 2 }

const customer: Customer = {
  name: 'Иван Петров',
  email: 'ivan@example.com',
  phone: '+79161234567',
  comment: '',
  deliveryMethod: 'pickup',
}

describe('заказ', () => {
  it('создаёт снимок позиций и покупателя', () => {
    const mutableBook = { ...book }
    const mutableLine = { book: mutableBook, quantity: 2 }
    const order = createOrder(
      [mutableLine],
      customer,
      'abcdef12-3456-7890-abcd-ef1234567890',
      '2026-12-13T12:00:00.000Z',
    )

    expect(order.number).toBe(makeOrderNumber(order.id))
    expect(order.items).toEqual([
      {
        productId: 'book-1',
        title: 'Тестовая книга',
        author: 'Тестовый автор',
        unitPrice: 900,
        quantity: 2,
      },
    ])

    mutableBook.price = 100
    expect(order.items[0].unitPrice).toBe(900)
  })

  it('считает итог и количество штук', () => {
    const order = createOrder(
      [line, { ...line, quantity: 1 }],
      customer,
      'abcdef12-3456-7890-abcd-ef1234567890',
      '2026-12-13T12:00:00.000Z',
    )

    expect(getOrderTotal(order)).toBe(2700)
    expect(getOrderItemCount(order)).toBe(3)
  })
})
