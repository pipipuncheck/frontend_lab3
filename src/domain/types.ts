export interface Book {
  id: string
  title: string
  author: string
  description: string
  price: number
  oldPrice: number | null
  genres: string[]
  rating: number
  inStock: boolean
  pages: number
  year: number
  cover: string
}

export interface PersistedCartItem {
  productId: string
  quantity: number
}

export type PersistedCart = PersistedCartItem[]

export interface CartLine {
  book: Book
  quantity: number
}

export interface CartTotals {
  count: number
  subtotal: number
  discount: number
  total: number
}

interface CustomerContact {
  name: string
  email: string
  phone: string
  comment: string
}

export type Customer = CustomerContact &
  (
    | { deliveryMethod: 'pickup' }
    | { deliveryMethod: 'delivery'; city: string; address: string }
  )

export interface OrderItem {
  productId: string
  title: string
  author: string
  unitPrice: number
  quantity: number
}

export interface Order {
  id: string
  number: string
  createdAt: string
  customer: Customer
  items: OrderItem[]
}

export type DeliveryMethod = Customer['deliveryMethod']
