import { usePageTitle } from '../hooks/usePageTitle'

export function OrdersPage() {
  usePageTitle('История заказов')

  return (
    <section className="page">
      <h1>История заказов</h1>
      <p className="lead">История заказов появится на следующем шаге.</p>
    </section>
  )
}
