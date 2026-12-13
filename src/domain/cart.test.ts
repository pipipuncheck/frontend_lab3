import { describe, expect, it } from 'vitest'
import type { Book, CartLine } from './types'
import {
  addBookToCart,
  calculateCartTotals,
  canCheckout,
  changeCartQuantity,
  removeBookFromCart,
} from './cart'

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

describe('корзина', () => {
  it('добавляет товар и ограничивает количество десятью', () => {
    const once = addBookToCart([], 'book-1')
    const twice = addBookToCart(once, 'book-1', 20)

    expect(once).toEqual([{ productId: 'book-1', quantity: 1 }])
    expect(twice).toEqual([{ productId: 'book-1', quantity: 10 }])
  })

  it('меняет количество в пределах от 1 до 10', () => {
    expect(changeCartQuantity([{ productId: 'book-1', quantity: 2 }], 'book-1', 0)).toEqual([
      { productId: 'book-1', quantity: 1 },
    ])
    expect(
      changeCartQuantity([{ productId: 'book-1', quantity: 2 }], 'book-1', 42),
    ).toEqual([{ productId: 'book-1', quantity: 10 }])
  })

  it('удаляет позицию', () => {
    expect(removeBookFromCart([{ productId: 'book-1', quantity: 2 }], 'book-1')).toEqual([])
  })

  it('считает сумму без скидки, скидку и итог', () => {
    expect(calculateCartTotals([line])).toEqual({
      count: 2,
      subtotal: 2000,
      discount: 200,
      total: 1800,
    })
  })

  it('запрещает оформление с отсутствующей книгой', () => {
    expect(canCheckout([line])).toBe(true)
    expect(canCheckout([{ ...line, book: { ...book, inStock: false } }])).toBe(false)
    expect(canCheckout([])).toBe(false)
  })
})
