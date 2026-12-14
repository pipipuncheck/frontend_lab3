import { Link, Outlet } from 'react-router-dom'
import { useStore } from '../state/useStore'

export function Layout() {
  const { totals } = useStore()

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Перейти к содержанию
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">
              К
            </span>
            <span className="brand-text">
              <span className="brand-name">Корешок</span>
              <span className="brand-note">книжный магазин</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Основная навигация">
            <Link
              className="nav-link"
              to="/cart"
              aria-label={
                totals.count > 0
                  ? `Корзина, товаров: ${totals.count}`
                  : 'Корзина'
              }
            >
              Корзина
              {totals.count > 0 && (
                <span className="cart-badge" aria-hidden="true">
                  {totals.count}
                </span>
              )}
            </Link>
            <Link className="nav-link" to="/orders">
              Заказы
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" className="container main-content" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>Корешок — книги для внимательного чтения</span>
          <span>Москва, 2026</span>
        </div>
      </footer>
    </div>
  )
}
