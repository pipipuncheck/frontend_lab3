import { useSearchParams } from 'react-router-dom'
import { BookCard } from '../components/BookCard'
import { CatalogFilters } from '../components/CatalogFilters'
import {
  catalogQueryToParams,
  DEFAULT_CATALOG_QUERY,
  filterAndSortBooks,
  parseCatalogQuery,
  type CatalogQuery,
} from '../domain/catalog'
import { usePageTitle } from '../hooks/usePageTitle'
import { BOOKS } from '../storage/catalog'

export function CatalogPage() {
  usePageTitle('Каталог')
  const [searchParams, setSearchParams] = useSearchParams()
  const query = parseCatalogQuery(searchParams)
  const books = filterAndSortBooks(BOOKS, query)

  function applyQuery(nextQuery: CatalogQuery): void {
    setSearchParams(catalogQueryToParams(nextQuery), { replace: true })
  }

  function resetQuery(): void {
    setSearchParams(catalogQueryToParams(DEFAULT_CATALOG_QUERY), {
      replace: true,
    })
  }

  return (
    <section className="page">
      <div className="page-header catalog-header">
        <div>
          <p className="eyebrow">Книги для внимательного чтения</p>
          <h1>Каталог</h1>
          <p className="lead">
            Найдите книгу по названию, автору, жанру или цене. Фильтры
            сохраняются в адресе страницы.
          </p>
        </div>
        <p className="catalog-count">Найдено: {books.length}</p>
      </div>

      <CatalogFilters
        query={query}
        onChange={applyQuery}
        onReset={resetQuery}
      />

      {books.length > 0 ? (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="empty-catalog">
          <h2>Ничего не найдено</h2>
          <p className="muted">
            Попробуйте изменить запрос, цену или выбранные жанры.
          </p>
          <button className="button" type="button" onClick={resetQuery}>
            Сбросить фильтры
          </button>
        </div>
      )}
    </section>
  )
}
