import type { CartLine, Customer, Order } from './types'

export function makeOrderNumber(id: string): string {
  return id.slice(0, 8).toUpperCase()
}

export function createOrder(
  lines: CartLine[],
  customer: Customer,
  id: string,
  createdAt: string,
): Order {
  return {
    id,
    number: makeOrderNumber(id),
    createdAt,
    customer,
    items: lines.map((line) => ({
      productId: line.book.id,
      title: line.book.title,
      author: line.book.author,
      unitPrice: line.book.price,
      quantity: line.quantity,
    })),
  }
}

export function getOrderTotal(order: Order): number {
  return order.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  )
}

export function getOrderItemCount(order: Order): number {
  return order.items.reduce((sum, item) => sum + item.quantity, 0)
}
