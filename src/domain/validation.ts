import type { Customer, DeliveryMethod } from './types'

export interface CheckoutFormValues {
  name: string
  email: string
  phone: string
  deliveryMethod: DeliveryMethod
  city: string
  address: string
  comment: string
}

export type CheckoutErrors = Partial<
  Record<'name' | 'email' | 'phone' | 'city' | 'address' | 'comment', string>
>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_ALLOWED_PATTERN = /^[+\d\s()-]+$/

export function normalizePhone(value: string): string {
  const trimmed = value.trim()

  if (trimmed === '' || !PHONE_ALLOWED_PATTERN.test(trimmed)) {
    return ''
  }

  const digits = trimmed.replace(/\D/g, '')

  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    return `+7${digits.slice(1)}`
  }

  if (digits.length === 10) {
    return `+7${digits}`
  }

  return ''
}

export function validateCheckout(values: CheckoutFormValues): CheckoutErrors {
  const errors: CheckoutErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const comment = values.comment.trim()

  if (name.length < 2 || name.length > 60) {
    errors.name = 'Введите имя от 2 до 60 символов.'
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Введите email в формате name@example.com.'
  }

  if (normalizePhone(values.phone) === '') {
    errors.phone = 'Введите российский номер, например +7 916 123-45-67.'
  }

  if (values.deliveryMethod === 'delivery') {
    if (values.city.trim() === '') {
      errors.city = 'Укажите город доставки.'
    }

    if (values.address.trim() === '') {
      errors.address = 'Укажите улицу, дом и квартиру.'
    }
  }

  if (comment.length > 300) {
    errors.comment = 'Комментарий не должен быть длиннее 300 символов.'
  }

  return errors
}

export function hasCheckoutErrors(errors: CheckoutErrors): boolean {
  return Object.keys(errors).length > 0
}

export function buildCustomer(values: CheckoutFormValues): Customer {
  const contact = {
    name: values.name.trim(),
    email: values.email.trim(),
    phone: normalizePhone(values.phone),
    comment: values.comment.trim(),
  }

  if (values.deliveryMethod === 'delivery') {
    return {
      ...contact,
      deliveryMethod: 'delivery',
      city: values.city.trim(),
      address: values.address.trim(),
    }
  }

  return { ...contact, deliveryMethod: 'pickup' }
}
