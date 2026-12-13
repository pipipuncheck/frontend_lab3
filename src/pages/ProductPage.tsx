import { useParams } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export function ProductPage() {
  const { id } = useParams()
  usePageTitle('Карточка товара')

  return (
    <section className="page">
      <div className="page-header">
        <p className="eyebrow">Карточка товара</p>
        <h1>Книга {id}</h1>
        <p className="lead">Страница товара будет собрана на следующем шаге.</p>
      </div>
    </section>
  )
}
