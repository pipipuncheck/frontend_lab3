import { describe, expect, it } from 'vitest'
import type { CheckoutFormValues } from './validation'
import {
  buildCustomer,
  normalizePhone,
  validateCheckout,
} from './validation'

const validValues: CheckoutFormValues = {
  name: 'Иван Петров',
  email: 'ivan@example.com',
  phone: '+7 (916) 123-45-67',
  deliveryMethod: 'pickup',
  city: '',
  address: '',
  comment: '',
}

describe('normalizePhone', () => {
  it('приводит российские номера к виду +7XXXXXXXXXX', () => {
    expect(normalizePhone('+7 (916) 123-45-67')).toBe('+79161234567')
    expect(normalizePhone('8 916 123 45 67')).toBe('+79161234567')
    expect(normalizePhone('9161234567')).toBe('+79161234567')
  })

  it('отклоняет буквы и неполные номера', () => {
    expect(normalizePhone('телефон')).toBe('')
    expect(normalizePhone('+7 916 123')).toBe('')
    expect(normalizePhone('')).toBe('')
  })
})

describe('validateCheckout', () => {
  it('пропускает корректную форму самовывоза', () => {
    expect(validateCheckout(validValues)).toEqual({})
  })

  it('проверяет обязательные поля', () => {
    const errors = validateCheckout({
      ...validValues,
      name: 'Я',
      email: 'wrong',
      phone: 'abc',
    })

    expect(errors.name).toBeDefined()
    expect(errors.email).toBeDefined()
    expect(errors.phone).toBeDefined()
  })

  it('требует город и адрес только для доставки', () => {
    const errors = validateCheckout({
      ...validValues,
      deliveryMethod: 'delivery',
    })

    expect(errors.city).toBeDefined()
    expect(errors.address).toBeDefined()
  })

  it('ограничивает комментарий 300 символами', () => {
    const errors = validateCheckout({
      ...validValues,
      comment: 'а'.repeat(301),
    })

    expect(errors.comment).toBeDefined()
  })
})

describe('buildCustomer', () => {
  it('не добавляет поля доставки при самовывозе', () => {
    const customer = buildCustomer({
      ...validValues,
      city: 'Москва',
      address: 'ул. Тверская, 1',
    })

    expect(customer.deliveryMethod).toBe('pickup')
    expect(customer).not.toHaveProperty('city')
    expect(customer).not.toHaveProperty('address')
  })

  it('сохраняет нормализованный телефон и адрес доставки', () => {
    const customer = buildCustomer({
      ...validValues,
      phone: '8 (916) 123-45-67',
      deliveryMethod: 'delivery',
      city: ' Москва ',
      address: ' ул. Тверская, 1 ',
    })

    expect(customer.phone).toBe('+79161234567')
    expect(customer).toMatchObject({
      deliveryMethod: 'delivery',
      city: 'Москва',
      address: 'ул. Тверская, 1',
    })
  })
})
