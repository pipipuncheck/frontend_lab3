import { describe, expect, it } from 'vitest'
import { BOOKS } from '../storage/catalog'
import {
  catalogQueryToParams,
  DEFAULT_CATALOG_QUERY,
  filterAndSortBooks,
  parseCatalogQuery,
} from './catalog'

describe('filterAndSortBooks', () => {
  it('ищет по названию и автору без учёта регистра', () => {
    const byAuthor = filterAndSortBooks(BOOKS, {
      ...DEFAULT_CATALOG_QUERY,
      search: 'булгаков',
    })
    const byTitle = filterAndSortBooks(BOOKS, {
      ...DEFAULT_CATALOG_QUERY,
      search: 'дюна',
    })

    expect(byAuthor.map((book) => book.id)).toContain('master-i-margarita')
    expect(byTitle.map((book) => book.id)).toEqual(['dyuna'])
  })

  it('объединяет жанры по правилу «или» и фильтрует по наличию', () => {
    const result = filterAndSortBooks(BOOKS, {
      ...DEFAULT_CATALOG_QUERY,
      genres: ['Поэзия'],
      inStockOnly: true,
    })

    expect(result.length).toBeGreaterThan(0)
    expect(
      result.every(
        (book) => book.genres.includes('Поэзия') && book.inStock,
      ),
    ).toBe(true)
  })

  it('фильтрует по диапазону цен и сортирует по возрастанию', () => {
    const result = filterAndSortBooks(BOOKS, {
      ...DEFAULT_CATALOG_QUERY,
      minPrice: 500,
      maxPrice: 700,
      sort: 'price-asc',
    })

    expect(result.length).toBeGreaterThan(1)
    expect(result.every((book) => book.price >= 500 && book.price <= 700)).toBe(
      true,
    )
    expect(result[0].price).toBeLessThanOrEqual(result[1].price)
  })

  it('сортирует по году от новых к старым', () => {
    const result = filterAndSortBooks(BOOKS, {
      ...DEFAULT_CATALOG_QUERY,
      sort: 'year',
    })

    expect(result[0].year).toBeGreaterThanOrEqual(result[1].year)
  })
})

describe('query-параметры каталога', () => {
  it('восстанавливает фильтры из URL', () => {
    const params = new URLSearchParams(
      'q=книга&genre=Роман&genre=Поэзия&min=400&max=900&stock=1&sort=rating',
    )

    expect(parseCatalogQuery(params)).toEqual({
      search: 'книга',
      genres: ['Роман', 'Поэзия'],
      minPrice: 400,
      maxPrice: 900,
      inStockOnly: true,
      sort: 'rating',
    })
  })

  it('записывает фильтры в URL и читает обратно', () => {
    const params = catalogQueryToParams({
      ...DEFAULT_CATALOG_QUERY,
      search: 'Толкин',
      genres: ['Фэнтези'],
      maxPrice: 800,
      sort: 'price-desc',
    })

    expect(parseCatalogQuery(params)).toEqual({
      ...DEFAULT_CATALOG_QUERY,
      search: 'Толкин',
      genres: ['Фэнтези'],
      maxPrice: 800,
      sort: 'price-desc',
    })
  })
})
