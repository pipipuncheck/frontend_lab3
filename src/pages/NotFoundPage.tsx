import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export function NotFoundPage() {
  usePageTitle('Страница не найдена')

  return (
    <section className="page empty-state">
      <p className="eyebrow">Ошибка 404</p>
      <h1>Страница не найдена</h1>
      <p className="lead">
        Такой страницы нет. Возможно, ссылка устарела или в адресе опечатка.
      </p>
      <Link className="button" to="/">
        Вернуться в каталог
      </Link>
    </section>
  )
}
