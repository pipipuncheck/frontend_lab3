import { Link } from 'react-router-dom'
import { BookCover } from '../components/BookCover'
import { MAX_QUANTITY } from '../domain/cart'
import { formatPrice } from '../domain/format'
import { usePageTitle } from '../hooks/usePageTitle'
import { useStore } from '../state/useStore'

export function CartPage() {
  usePageTitle('Корзина')
  const { lines, totals, hasOutOfStock, updateQuantity, removeFromCart } =
    useStore()

  if (lines.length === 0) {
    return (
      <section className="page empty-state">
        <p className="eyebrow">Корзина</p>
        <h1>Корзина пуста</h1>
        <p className="lead">
          Добавьте книги из каталога — они сохранятся в этом браузере.
        </p>
        <Link className="button" to="/">
          Перейти в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="page">
      <div className="page-header cart-header">
        <p className="eyebrow">Ваш заказ</p>
        <h1>Корзина</h1>
        <p className="lead">
          Количество можно изменить от 1 до {MAX_QUANTITY}. Цены пересчитываются
          по актуальному каталогу.
        </p>
      </div>

      <div className="cart-layout">
        <ul className="cart-list">
          {lines.map((line) => {
            const book = line.book
            const lineTotal = book.price * line.quantity

            return (
              <li className="cart-item" key={book.id}>
                <Link
                  className="cart-item-cover"
                  to={`/product/${book.id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <BookCover book={book} />
                </Link>

                <div className="cart-item-main">
                  <p className="book-genres">{book.genres.join(' · ')}</p>
                  <h2 className="cart-item-title">
                    <Link to={`/product/${book.id}`}>{book.title}</Link>
                  </h2>
                  <p className="cart-item-author">{book.author}</p>
                  <p className="cart-unit-price">
                    {formatPrice(book.price)} за штуку
                  </p>

                  {!book.inStock && (
                    <p className="cart-warning">
                      Нет в наличии. Удалите книгу, чтобы оформить заказ.
                    </p>
                  )}

                  <div className="cart-item-actions">
                    <div
                      className="quantity-stepper"
                      role="group"
                      aria-label={`Количество книги «${book.title}»`}
                    >
                      <button
                        type="button"
                        aria-label={`Уменьшить количество книги «${book.title}»`}
                        disabled={line.quantity <= 1}
                        onClick={() =>
                          updateQuantity(book.id, line.quantity - 1)
                        }
                      >
                        <span aria-hidden="true">−</span>
                      </button>
                      <span className="quantity-value" aria-live="polite">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Увеличить количество книги «${book.title}»`}
                        disabled={
                          !book.inStock || line.quantity >= MAX_QUANTITY
                        }
                        onClick={() =>
                          updateQuantity(book.id, line.quantity + 1)
                        }
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>

                    <button
                      className="remove-button"
                      type="button"
                      onClick={() => removeFromCart(book.id)}
                    >
                      Удалить
                    </button>
                  </div>
                </div>

                <p className="cart-line-total">{formatPrice(lineTotal)}</p>
              </li>
            )
          })}
        </ul>

        <aside className="summary-card" aria-labelledby="cart-summary-title">
          <h2 id="cart-summary-title">Итого</h2>
          <dl className="summary-list">
            <div>
              <dt>Штук в корзине</dt>
              <dd>{totals.count}</dd>
            </div>
            <div>
              <dt>Сумма без скидки</dt>
              <dd>{formatPrice(totals.subtotal)}</dd>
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

          {hasOutOfStock && (
            <p className="summary-warning" role="status">
              В корзине есть книга не в наличии. Удалите её, чтобы продолжить
              оформление.
            </p>
          )}

          {hasOutOfStock ? (
            <button className="button summary-button" type="button" disabled>
              Оформить заказ
            </button>
          ) : (
            <Link className="button summary-button" to="/checkout">
              Оформить заказ
            </Link>
          )}

          <Link className="continue-link" to="/">
            Продолжить покупки
          </Link>
        </aside>
      </div>
    </section>
  )
}
