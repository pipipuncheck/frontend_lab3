import {
  parseSortValue,
  SORT_OPTIONS,
  type CatalogQuery,
} from '../domain/catalog'
import { GENRES } from '../storage/catalog'

interface CatalogFiltersProps {
  query: CatalogQuery
  onChange: (query: CatalogQuery) => void
  onReset: () => void
}

export function CatalogFilters({
  query,
  onChange,
  onReset,
}: CatalogFiltersProps) {
  function toggleGenre(genre: string): void {
    const genres = query.genres.includes(genre)
      ? query.genres.filter((item) => item !== genre)
      : [...query.genres, genre]

    onChange({ ...query, genres })
  }

  function updatePrice(field: 'minPrice' | 'maxPrice', value: string): void {
    const parsed = value === '' ? null : Number(value)
    const nextValue =
      parsed === null || !Number.isFinite(parsed) || parsed < 0 ? null : parsed

    onChange({ ...query, [field]: nextValue })
  }

  return (
    <section className="catalog-filters" aria-label="Поиск и фильтры">
      <div className="filter-row filter-row-main">
        <div className="field search-field">
          <label htmlFor="catalog-search">Поиск по названию и автору</label>
          <input
            id="catalog-search"
            type="search"
            value={query.search}
            placeholder="Например, Булгаков"
            onChange={(event) =>
              onChange({ ...query, search: event.target.value })
            }
          />
        </div>

        <div className="field sort-field">
          <label htmlFor="catalog-sort">Сортировка</label>
          <select
            id="catalog-sort"
            value={query.sort}
            onChange={(event) =>
              onChange({
                ...query,
                sort: parseSortValue(event.target.value),
              })
            }
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-row filter-row-options">
        <fieldset className="filter-group genre-filter">
          <legend>Жанр</legend>
          <div className="checkbox-grid">
            {GENRES.map((genre) => (
              <label className="checkbox-label" key={genre}>
                <input
                  type="checkbox"
                  checked={query.genres.includes(genre)}
                  onChange={() => toggleGenre(genre)}
                />
                <span>{genre}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="filter-group">
          <span className="filter-label">Цена, ₽</span>
          <div className="price-range">
            <div className="field field-compact">
              <label htmlFor="price-min">от</label>
              <input
                id="price-min"
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={query.minPrice ?? ''}
                onChange={(event) => updatePrice('minPrice', event.target.value)}
              />
            </div>
            <div className="field field-compact">
              <label htmlFor="price-max">до</label>
              <input
                id="price-max"
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={query.maxPrice ?? ''}
                onChange={(event) => updatePrice('maxPrice', event.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="filter-group stock-filter">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={query.inStockOnly}
              onChange={(event) =>
                onChange({ ...query, inStockOnly: event.target.checked })
              }
            />
            <span>Только в наличии</span>
          </label>
          <button
            className="button button-secondary button-small reset-filters"
            type="button"
            onClick={onReset}
          >
            Сбросить фильтры
          </button>
        </div>
      </div>
    </section>
  )
}
