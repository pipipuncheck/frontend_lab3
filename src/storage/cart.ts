import type { PersistedCart, PersistedCartItem } from '../domain/types'
import { isRecord, parseJson } from './json'
import { STORAGE_KEYS } from './keys'

function isCartItem(value: unknown): value is PersistedCartItem {
  if (!isRecord(value)) {
    return false
  }

  return (
    typeof value.productId === 'string' &&
    typeof value.quantity === 'number' &&
    Number.isInteger(value.quantity) &&
    value.quantity >= 1
  )
}

export function readCart(): PersistedCart {
  const raw = parseJson(localStorage.getItem(STORAGE_KEYS.cart))

  if (!Array.isArray(raw)) {
    return []
  }

  return raw.filter(isCartItem).map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
  }))
}

export function writeCart(cart: PersistedCart): void {
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart))
}
