import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BookCover } from '../components/BookCover'
import { QuantitySelect } from '../components/QuantitySelect'
import { formatPrice, getDiscountPercent } from '../domain/format'
import { usePageTitle } from '../hooks/usePageTitle'
import { getBookById } from '../storage/catalog'
import { useStore } from '../state/useStore'

export function ProductPage() {
  const { id } = useParams()
  const book = getBookById(id ?? '')
  usePageTitle(book?.title ?? 'Товар не найден')

  const { addToCart } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [addedQuantity, setAddedQuantity] = useState<number | null>(null)

  if (book === undefined) {
    return (
      <section className="page empty-state">
        <p className="eyebrow">Карточка товара</p>
        <h1>Товар не найден</h1>
        <p className="lead">
          Книги с таким адресом нет в каталоге. Возможно, ссылка устарела.
        </p>
        <Link className="button" to="/">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const discount = getDiscountPercent(book.price, book.oldPrice)

  function handleAdd(): void {
    if (book === undefined) {
      return
    }

    addToCart(book.id, quantity)
    setAddedQuantity(quantity)
  }

  return (
    <section className="page product-page">
      <Link className="back-link" to="/">
        ← Вернуться в каталог
      </Link>

      <div className="product-layout">
        <div className="product-cover-column">
          <div
            className={book.inStock ? 'product-cover' : 'product-cover is-dimmed'}
          >
            <BookCover book={book} />
          </div>
        </div>

        <div className="product-info">
          <p className="book-genres">{book.genres.join(' · ')}</p>
          <h1 className="product-title">{book.title}</h1>
          <p className="product-author">{book.author}</p>

          <dl className="product-facts">
            <div>
              <dt>Рейтинг</dt>
              <dd>★ {book.rating.toFixed(1)} из 5</dd>
            </div>
            <div>
              <dt>Год издания</dt>
              <dd>{book.year}</dd>
            </div>
            <div>
              <dt>Страниц</dt>
              <dd>{book.pages}</dd>
            </div>
          </dl>

          <div className="product-price-row">
            <span className="product-price">{formatPrice(book.price)}</span>
            {book.oldPrice !== null && (
              <span className="old-price product-old-price">
                {formatPrice(book.oldPrice)}
              </span>
            )}
            {discount !== null && (
              <span className="discount-badge product-discount">
                Скидка {discount}%
              </span>
            )}
          </div>

          <p className="product-description">{book.description}</p>

          {book.inStock ? (
            <div className="purchase-panel">
              <p className="stock-status in-stock">Есть в наличии</p>
              <div className="purchase-row">
                <QuantitySelect value={quantity} onChange={setQuantity} />
                <button className="button" type="button" onClick={handleAdd}>
                  Добавить в корзину
                </button>
              </div>
              <p className="added-message" role="status" aria-live="polite">
                {addedQuantity === null
                  ? ''
                  : `Добавлено в корзину: ${addedQuantity} шт.`}
              </p>
            </div>
          ) : (
            <div className="purchase-panel unavailable-panel">
              <p className="stock-status out-of-stock">Нет в наличии</p>
              <p className="muted">
                Эту книгу нельзя добавить в корзину, пока она не появится на
                складе.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
