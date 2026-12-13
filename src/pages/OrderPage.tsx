import { Link, useParams } from 'react-router-dom'
import { formatDate, formatPrice } from '../domain/format'
import { getOrderItemCount, getOrderTotal } from '../domain/order'
import { usePageTitle } from '../hooks/usePageTitle'
import { useStore } from '../state/useStore'

export function OrderPage() {
  const { id } = useParams()
  const { orders } = useStore()
  const order = orders.find((candidate) => candidate.id === id)
  usePageTitle(order ? `Заказ № ${order.number}` : 'Заказ не найден')

  if (order === undefined) {
    return (
      <section className="page empty-state">
        <p className="eyebrow">Заказ</p>
        <h1>Заказ не найден</h1>
        <p className="lead">
          В истории этого браузера нет заказа с таким номером.
        </p>
        <Link className="button" to="/orders">
          Перейти к истории заказов
        </Link>
      </section>
    )
  }

  const customer = order.customer
  const total = getOrderTotal(order)

  return (
    <section className="page">
      <Link className="back-link" to="/orders">
        ← Все заказы
      </Link>

      <div className="order-head">
        <div>
          <p className="eyebrow">Заказ оформлен</p>
          <h1>Заказ № {order.number}</h1>
        </div>
        <p className="order-date">
          <time dateTime={order.createdAt}>{formatDate(order.createdAt)}</time>
        </p>
      </div>

      <div className="order-content">
        <div className="order-items-card">
          <h2>Состав заказа</h2>
          <ul className="order-items">
            {order.items.map((item) => (
              <li key={item.productId}>
                <div>
                  <p className="order-item-title">{item.title}</p>
                  <p className="order-item-author">{item.author}</p>
                  <p className="order-item-price">
                    {formatPrice(item.unitPrice)} × {item.quantity}
                  </p>
                </div>
                <p className="order-item-total">
                  {formatPrice(item.unitPrice * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="order-total-row">
            <span>
              {order.items.length} поз. · {getOrderItemCount(order)} шт.
            </span>
            <span>
              Итого: <strong>{formatPrice(total)}</strong>
            </span>
          </div>
        </div>

        <aside className="order-info">
          <h2>Получатель</h2>
          <dl className="order-info-list">
            <div>
              <dt>Имя</dt>
              <dd>{customer.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{customer.email}</dd>
            </div>
            <div>
              <dt>Телефон</dt>
              <dd>{customer.phone}</dd>
            </div>
            <div>
              <dt>Получение</dt>
              <dd>
                {customer.deliveryMethod === 'pickup'
                  ? 'Самовывоз'
                  : 'Доставка'}
              </dd>
            </div>
            {customer.deliveryMethod === 'delivery' && (
              <div>
                <dt>Адрес</dt>
                <dd>
                  {customer.city}, {customer.address}
                </dd>
              </div>
            )}
            {customer.comment !== '' && (
              <div>
                <dt>Комментарий</dt>
                <dd>{customer.comment}</dd>
              </div>
            )}
          </dl>
        </aside>
      </div>

      <div className="order-actions">
        <Link className="button" to="/">
          Вернуться в каталог
        </Link>
        <Link className="button button-secondary" to="/orders">
          Все заказы
        </Link>
      </div>
    </section>
  )
}
