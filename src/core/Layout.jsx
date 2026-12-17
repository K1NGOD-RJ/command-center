import { NavLink } from 'react-router-dom'
import { modules } from '../modules'
import { useAuth } from './auth'
import { icons } from './icons'

// Sidebar on wide screens (PC), bottom tab bar on phones. Same markup, CSS decides.
export default function Layout({ children }) {
  const { signOut } = useAuth()
  const tabs = [
    { to: '/', label: 'Home', icon: icons.home, end: true },
    ...modules.map((m) => ({ to: `/${m.id}`, label: m.name, icon: m.icon })),
  ]

  return (
    <div className="shell">
      <nav className="nav">
        <div className="brand">Command Center</div>
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.end} className="nav-item">
            {t.icon}
            <span>{t.label}</span>
          </NavLink>
        ))}
        <button className="nav-item signout" onClick={signOut}>
          {icons.logout}
          <span>Sign out</span>
        </button>
      </nav>
      <main className="page">{children}</main>
    </div>
  )
}
