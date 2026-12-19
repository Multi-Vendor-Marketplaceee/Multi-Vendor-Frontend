import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { usePortal } from './PortalContext'

// menu item: [path, icon, label, end?]
export default function Layout({ menu, title, locked }) {
  const { s, d } = usePortal()
  const nav = useNavigate()
  const { pathname } = useLocation()
  const cur = menu.find((m) => m[0] === pathname) || menu[0]
  return (
    <div className="pt-shell">
      <aside className="pt-side">
        <div className="pt-brand">🛍️ ShopEase<small>{title}</small></div>
        <nav className="pt-nav">
          {menu.map(([to, icon, label, end]) => <NavLink key={to} to={to} end={end}><span>{icon}</span>{label}</NavLink>)}
        </nav>
      </aside>
      <main className="pt-main">
        <header className="pt-head">
          <h1>{cur[1]} {cur[2]}</h1>
          <div className="pt-user">
            <span>{s.user.name}</span><span className="pt-av">{s.user.name[0]}</span>
            <button className="pt-btn ghost sm" onClick={() => nav('/')}>View store</button>
            <button className="pt-btn ghost sm" onClick={() => { d({ type: 'logout' }); nav('/portal') }}>Logout</button>
          </div>
        </header>
        {locked || <Outlet />}
      </main>
    </div>
  )
}
