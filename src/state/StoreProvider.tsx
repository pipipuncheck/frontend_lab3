import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  addBookToCart,
  buildCartLines,
  calculateCartTotals,
  canCheckout,
  changeCartQuantity,
  removeBookFromCart,
} from '../domain/cart'
import { createOrder } from '../domain/order'
import type { Customer, Order, PersistedCart } from '../domain/types'
import { readCart, writeCart } from '../storage/cart'
import { BOOKS, getBookById } from '../storage/catalog'
import { readOrders, writeOrders } from '../storage/orders'
import { StoreContext } from './store-context'

interface StoreProviderProps {
  children: ReactNode
}

export function StoreProvider({ children }: StoreProviderProps) {
  const [cart, setCart] = useState<PersistedCart>(() => readCart())
  const [orders, setOrders] = useState<Order[]>(() => readOrders())

  useEffect(() => {
    writeCart(cart)
  }, [cart])

  useEffect(() => {
    writeOrders(orders)
  }, [orders])

  const lines = useMemo(() => buildCartLines(cart, BOOKS), [cart])
  const totals = useMemo(() => calculateCartTotals(lines), [lines])
  const hasOutOfStock = lines.some((line) => !line.book.inStock)

  const addToCart = useCallback((productId: string, quantity = 1) => {
    const book = getBookById(productId)

    if (book === undefined || !book.inStock) {
      return
    }

    setCart((current) => addBookToCart(current, productId, quantity))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const book = getBookById(productId)

    setCart((current) => {
      const currentLine = current.find((item) => item.productId === productId)

      if (
        book !== undefined &&
        !book.inStock &&
        currentLine !== undefined &&
        quantity > currentLine.quantity
      ) {
        return current
      }

      return changeCartQuantity(current, productId, quantity)
    })
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setCart((current) => removeBookFromCart(current, productId))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const placeOrder = useCallback(
    (customer: Customer): Order | null => {
      if (!canCheckout(lines)) {
        return null
      }

      const id = crypto.randomUUID()
      const order = createOrder(lines, customer, id, new Date().toISOString())
      setOrders((current) => [order, ...current])
      setCart([])
      return order
    },
    [lines],
  )

  const value = useMemo(
    () => ({
      cart,
      lines,
      orders,
      totals,
      hasOutOfStock,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
    }),
    [
      cart,
      lines,
      orders,
      totals,
      hasOutOfStock,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
    ],
  )

  return <StoreContext value={value}>{children}</StoreContext>
}
