import { describe, expect, it } from 'vitest'
import { formatPrice, getDiscountPercent } from './format'

describe('formatPrice', () => {
  it('добавляет разделитель тысяч и знак рубля', () => {
    expect(formatPrice(1290)).toBe('1 290 ₽')
  })

  it('округляет дробную цену', () => {
    expect(formatPrice(99.6)).toBe('100 ₽')
  })
})

describe('getDiscountPercent', () => {
  it('считает скидку от старой цены', () => {
    expect(getDiscountPercent(900, 1000)).toBe(10)
  })

  it('возвращает null без скидки', () => {
    expect(getDiscountPercent(1000, null)).toBeNull()
    expect(getDiscountPercent(1000, 1000)).toBeNull()
  })
})
