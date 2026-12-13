import { formatPrice } from '../domain/format'
import type { CartLine, CartTotals } from '../domain/types'

interface CheckoutSummaryProps {
  lines: CartLine[]
  totals: CartTotals
}

export function CheckoutSummary({ lines, totals }: CheckoutSummaryProps) {
  return (
    <aside className="summary-card checkout-summary" aria-labelledby="checkout-summary">
      <h2 id="checkout-summary">Ваш заказ</h2>
      <ul className="checkout-summary-list">
        {lines.map((line) => (
          <li key={line.book.id}>
            <span>
              {line.book.title}
              <span className="summary-quantity"> × {line.quantity}</span>
            </span>
            <span>{formatPrice(line.book.price * line.quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="summary-list">
        <div>
          <dt>Штук в заказе</dt>
          <dd>{totals.count}</dd>
        </div>
        <div>
          <dt>Скидка</dt>
          <dd>−{formatPrice(totals.discount)}</dd>
        </div>
        <div className="summary-total">
          <dt>К оплате</dt>
          <dd>{formatPrice(totals.total)}</dd>
        </div>
      </dl>
      <p className="summary-note">
        Это учебный магазин: оплата и доставка не производятся.
      </p>
    </aside>
  )
}
