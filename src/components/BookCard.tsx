import { Link } from 'react-router-dom'
import { getDiscountPercent } from '../domain/format'
import { formatPrice } from '../domain/format'
import type { Book } from '../domain/types'
import { useStore } from '../state/useStore'
import { BookCover } from './BookCover'

interface BookCardProps {
  book: Book
}

export function BookCard({ book }: BookCardProps) {
  const { addToCart } = useStore()
  const discount = getDiscountPercent(book.price, book.oldPrice)

  return (
    <article className="book-card">
      <Link
        className="book-cover-link"
        to={`/product/${book.id}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <BookCover book={book} />
      </Link>

      <div className="book-card-body">
        <p className="book-genres">{book.genres.join(' · ')}</p>
        <h2 className="book-title">
          <Link to={`/product/${book.id}`}>{book.title}</Link>
        </h2>
        <p className="book-author">{book.author}</p>

        <div className="book-meta">
          <span
            className="book-rating"
            aria-label={`Рейтинг ${book.rating.toFixed(1)} из 5`}
          >
            <span aria-hidden="true">★</span> {book.rating.toFixed(1)}
          </span>
          {!book.inStock && <span className="stock-badge">Нет в наличии</span>}
        </div>

        <div className="book-price-row">
          <span className="book-price">{formatPrice(book.price)}</span>
          {book.oldPrice !== null && (
            <span className="old-price">{formatPrice(book.oldPrice)}</span>
          )}
          {discount !== null && (
            <span className="discount-badge">−{discount}%</span>
          )}
        </div>

        {book.inStock && (
          <button
            className="button button-small book-add-button"
            type="button"
            onClick={() => addToCart(book.id)}
          >
            В корзину
          </button>
        )}
      </div>
    </article>
  )
}
