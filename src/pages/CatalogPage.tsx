import { usePageTitle } from '../hooks/usePageTitle'

export function CatalogPage() {
  usePageTitle('Каталог')

  return (
    <section className="page">
      <div className="page-header">
        <p className="eyebrow">Книги в наличии и на заказ</p>
        <h1>Каталог</h1>
        <p className="lead">
          Здесь появится подборка книг с поиском, фильтрами и сортировкой.
        </p>
      </div>
      <div className="placeholder-card">
        Каталог наполняется. Следующий шаг — карточки книг и фильтры.
      </div>
    </section>
  )
}
