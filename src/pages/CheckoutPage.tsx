import { Link } from 'react-router-dom'
import { CheckoutForm } from '../components/CheckoutForm'
import { CheckoutSummary } from '../components/CheckoutSummary'
import { usePageTitle } from '../hooks/usePageTitle'
import { useStore } from '../state/useStore'

export function CheckoutPage() {
  usePageTitle('Оформление заказа')
  const { lines, totals, hasOutOfStock } = useStore()

  if (lines.length === 0) {
    return (
      <section className="page empty-state">
        <p className="eyebrow">Оформление заказа</p>
        <h1>Корзина пуста</h1>
        <p className="lead">
          Добавьте книги в корзину, чтобы перейти к оформлению заказа.
        </p>
        <Link className="button" to="/">
          Перейти в каталог
        </Link>
      </section>
    )
  }

  if (hasOutOfStock) {
    return (
      <section className="page empty-state">
        <p className="eyebrow">Оформление заказа</p>
        <h1>Заказ пока нельзя оформить</h1>
        <p className="lead">
          В корзине есть книга не в наличии. Удалите её или уменьшите количество,
          затем вернитесь к оформлению.
        </p>
        <Link className="button" to="/cart">
          Вернуться в корзину
        </Link>
      </section>
    )
  }

  return (
    <section className="page">
      <div className="page-header checkout-header">
        <p className="eyebrow">Последний шаг</p>
        <h1>Оформление заказа</h1>
        <p className="lead">
          Заполните контактные данные и выберите способ получения. Заказ
          сохранится в этом браузере.
        </p>
      </div>

      <div className="checkout-layout">
        <CheckoutForm />
        <CheckoutSummary lines={lines} totals={totals} />
      </div>
    </section>
  )
}
