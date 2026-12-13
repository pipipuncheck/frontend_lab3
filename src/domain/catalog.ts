import type { Book } from './types'

export type SortValue =
  | 'title'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'year'

export interface CatalogQuery {
  search: string
  genres: string[]
  minPrice: number | null
  maxPrice: number | null
  inStockOnly: boolean
  sort: SortValue
}

export const SORT_OPTIONS: { value: SortValue; label: string }[] = [
  { value: 'title', label: 'По названию' },
  { value: 'price-asc', label: 'По цене: сначала дешевле' },
  { value: 'price-desc', label: 'По цене: сначала дороже' },
  { value: 'rating', label: 'По рейтингу' },
  { value: 'year', label: 'По году: сначала новые' },
]

export const DEFAULT_CATALOG_QUERY: CatalogQuery = {
  search: '',
  genres: [],
  minPrice: null,
  maxPrice: null,
  inStockOnly: false,
  sort: 'title',
}

function parsePrice(value: string | null): number | null {
  if (value === null || value.trim() === '') {
    return null
  }

  const price = Number(value)
  return Number.isFinite(price) && price >= 0 ? price : null
}

export function parseSortValue(value: string | null): SortValue {
  switch (value) {
    case 'price-asc':
    case 'price-desc':
    case 'rating':
    case 'year':
      return value
    default:
      return 'title'
  }
}

export function parseCatalogQuery(params: URLSearchParams): CatalogQuery {
  return {
    search: params.get('q') ?? '',
    genres: Array.from(new Set(params.getAll('genre'))),
    minPrice: parsePrice(params.get('min')),
    maxPrice: parsePrice(params.get('max')),
    inStockOnly: params.get('stock') === '1',
    sort: parseSortValue(params.get('sort')),
  }
}

export function catalogQueryToParams(query: CatalogQuery): URLSearchParams {
  const params = new URLSearchParams()

  if (query.search !== '') {
    params.set('q', query.search)
  }

  query.genres.forEach((genre) => {
    params.append('genre', genre)
  })

  if (query.minPrice !== null) {
    params.set('min', String(query.minPrice))
  }

  if (query.maxPrice !== null) {
    params.set('max', String(query.maxPrice))
  }

  if (query.inStockOnly) {
    params.set('stock', '1')
  }

  params.set('sort', query.sort)
  return params
}

export function filterAndSortBooks(
  books: Book[],
  query: CatalogQuery,
): Book[] {
  const search = query.search.trim().toLocaleLowerCase('ru')

  const filtered = books.filter((book) => {
    const matchesSearch =
      search === '' ||
      book.title.toLocaleLowerCase('ru').includes(search) ||
      book.author.toLocaleLowerCase('ru').includes(search)

    const matchesGenres =
      query.genres.length === 0 ||
      book.genres.some((genre) => query.genres.includes(genre))

    const matchesMinPrice =
      query.minPrice === null || book.price >= query.minPrice

    const matchesMaxPrice =
      query.maxPrice === null || book.price <= query.maxPrice

    const matchesStock = !query.inStockOnly || book.inStock

    return (
      matchesSearch &&
      matchesGenres &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesStock
    )
  })

  return [...filtered].sort((first, second) => {
    switch (query.sort) {
      case 'price-asc':
        return first.price - second.price || compareTitles(first, second)
      case 'price-desc':
        return second.price - first.price || compareTitles(first, second)
      case 'rating':
        return second.rating - first.rating || compareTitles(first, second)
      case 'year':
        return second.year - first.year || compareTitles(first, second)
      default:
        return compareTitles(first, second)
    }
  })
}

function compareTitles(first: Book, second: Book): number {
  return first.title.localeCompare(second.title, 'ru')
}
