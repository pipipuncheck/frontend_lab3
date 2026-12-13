import type { Customer, Order, OrderItem } from '../domain/types'
import { isRecord, parseJson } from './json'
import { STORAGE_KEYS } from './keys'

function isString(value: unknown): value is string {
  return typeof value === 'string'
}

function isCustomer(value: unknown): value is Customer {
  if (!isRecord(value)) {
    return false
  }

  const hasBaseFields =
    isString(value.name) &&
    isString(value.email) &&
    isString(value.phone) &&
    isString(value.comment) &&
    (value.deliveryMethod === 'pickup' || value.deliveryMethod === 'delivery')

  if (!hasBaseFields) {
    return false
  }

  if (value.deliveryMethod === 'delivery') {
    return isString(value.city) && isString(value.address)
  }

  return true
}

function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value)) {
    return false
  }

  return (
    isString(value.productId) &&
    isString(value.title) &&
    isString(value.author) &&
    typeof value.unitPrice === 'number' &&
    typeof value.quantity === 'number' &&
    Number.isInteger(value.quantity) &&
    value.quantity >= 1
  )
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) {
    return false
  }

  return (
    isString(value.id) &&
    isString(value.number) &&
    isString(value.createdAt) &&
    isCustomer(value.customer) &&
    Array.isArray(value.items) &&
    value.items.every(isOrderItem)
  )
}

export function readOrders(): Order[] {
  const raw = parseJson(localStorage.getItem(STORAGE_KEYS.orders))

  if (!Array.isArray(raw)) {
    return []
  }

  return raw.filter(isOrder)
}

export function writeOrders(orders: Order[]): void {
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders))
}
