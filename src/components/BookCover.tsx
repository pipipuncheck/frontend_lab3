import type { Book } from '../domain/types'

interface BookCoverProps {
  book: Book
}

export function BookCover({ book }: BookCoverProps) {
  return (
    <div
      className="book-cover"
      style={{ backgroundColor: book.cover }}
      role="img"
      aria-label={`Обложка книги «${book.title}»`}
    >
      <span className="book-cover-author">{book.author}</span>
      <span className="book-cover-title">{book.title}</span>
      <span className="book-cover-mark">Корешок</span>
    </div>
  )
}
