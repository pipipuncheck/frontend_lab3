import { usePageTitle } from '../hooks/usePageTitle'

export function CartPage() {
  usePageTitle('Корзина')

  return (
    <section className="page">
      <h1>Корзина</h1>
      <p className="lead">Корзина будет работать на следующем шаге.</p>
    </section>
  )
}
