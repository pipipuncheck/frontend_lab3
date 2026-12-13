import { Link } from 'react-router-dom'
import { formatDate, formatPrice } from '../domain/format'
import { getOrderItemCount, getOrderTotal } from '../domain/order'
import { usePageTitle } from '../hooks/usePageTitle'
import { useStore } from '../state/useStore'

export function OrdersPage() {
  usePageTitle('История заказов')
  const { orders } = useStore()

  if (orders.length === 0) {
    return (
      <section className="page empty-state">
        <p className="eyebrow">История покупок</p>
        <h1>Заказов пока нет</h1>
        <p className="lead">
          Здесь появятся оформленные заказы этого браузера.
        </p>
        <Link className="button" to="/">
          Перейти в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="page">
      <div className="page-header">
        <p className="eyebrow">История покупок</p>
        <h1>Мои заказы</h1>
        <p className="lead">
          Все заказы, оформленные в этом браузере, от новых к старым.
        </p>
      </div>

      <ul className="orders-list">
        {orders.map((order) => (
          <li key={order.id}>
            <Link className="order-list-link" to={`/order/${order.id}`}>
              <div>
                <p className="order-list-number">Заказ № {order.number}</p>
                <p className="order-list-date">
                  <time dateTime={order.createdAt}>
                    {formatDate(order.createdAt)}
                  </time>
                </p>
              </div>
              <div className="order-list-total">
                <strong>{formatPrice(getOrderTotal(order))}</strong>
                <span>
                  {order.items.length} поз. · {getOrderItemCount(order)} шт.
                </span>
              </div>
              <span className="order-list-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
