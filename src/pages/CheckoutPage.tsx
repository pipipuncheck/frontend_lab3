import { usePageTitle } from '../hooks/usePageTitle'

export function CheckoutPage() {
  usePageTitle('Оформление заказа')

  return (
    <section className="page">
      <h1>Оформление заказа</h1>
      <p className="lead">Форма покупателя появится на следующем шаге.</p>
    </section>
  )
}
