import { useParams } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export function OrderPage() {
  const { id } = useParams()
  usePageTitle('Заказ')

  return (
    <section className="page">
      <h1>Заказ {id}</h1>
      <p className="lead">Страница заказа появится на следующем шаге.</p>
    </section>
  )
}
