import { createContext } from 'react'
import type {
  CartLine,
  CartTotals,
  Customer,
  Order,
  PersistedCart,
} from '../domain/types'

export interface StoreValue {
  cart: PersistedCart
  lines: CartLine[]
  orders: Order[]
  totals: CartTotals
  hasOutOfStock: boolean
  addToCart: (productId: string, quantity?: number) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
  placeOrder: (customer: Customer) => Order | null
}

export const StoreContext = createContext<StoreValue | null>(null)
