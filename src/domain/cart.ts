import type { Book, CartLine, CartTotals, PersistedCart } from './types'

export const MAX_QUANTITY = 10

export function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity)))
}

export function addBookToCart(
  cart: PersistedCart,
  productId: string,
  quantity = 1,
): PersistedCart {
  const safeQuantity = Math.max(1, Math.trunc(quantity))
  const existing = cart.find((item) => item.productId === productId)

  if (existing === undefined) {
    return [
      ...cart,
      { productId, quantity: Math.min(MAX_QUANTITY, safeQuantity) },
    ]
  }

  return cart.map((item) =>
    item.productId === productId
      ? {
          ...item,
          quantity: Math.min(MAX_QUANTITY, item.quantity + safeQuantity),
        }
      : item,
  )
}

export function changeCartQuantity(
  cart: PersistedCart,
  productId: string,
  quantity: number,
): PersistedCart {
  return cart.map((item) =>
    item.productId === productId
      ? { ...item, quantity: clampQuantity(quantity) }
      : item,
  )
}

export function removeBookFromCart(
  cart: PersistedCart,
  productId: string,
): PersistedCart {
  return cart.filter((item) => item.productId !== productId)
}

export function buildCartLines(cart: PersistedCart, books: Book[]): CartLine[] {
  return cart.flatMap((item) => {
    const book = books.find((candidate) => candidate.id === item.productId)

    if (book === undefined) {
      return []
    }

    return [{ book, quantity: clampQuantity(item.quantity) }]
  })
}

export function calculateCartTotals(lines: CartLine[]): CartTotals {
  return lines.reduce<CartTotals>(
    (totals, line) => {
      const price = line.book.price * line.quantity
      const oldPrice = (line.book.oldPrice ?? line.book.price) * line.quantity
      const lineDiscount = Math.max(0, oldPrice - price)

      return {
        count: totals.count + line.quantity,
        subtotal: totals.subtotal + price + lineDiscount,
        discount: totals.discount + lineDiscount,
        total: totals.total + price,
      }
    },
    { count: 0, subtotal: 0, discount: 0, total: 0 },
  )
}

export function canCheckout(lines: CartLine[]): boolean {
  return lines.length > 0 && lines.every((line) => line.book.inStock)
}
