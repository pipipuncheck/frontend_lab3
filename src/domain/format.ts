export function formatPrice(value: number): string {
  const rounded = Math.round(value)
  return `${rounded.toLocaleString('ru-RU').replace(/\u00a0/g, ' ')} ₽`
}

export function getDiscountPercent(price: number, oldPrice: number | null): number | null {
  if (oldPrice === null || oldPrice <= price) {
    return null
  }

  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(isoDate))
}
