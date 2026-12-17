import { Link } from 'react-router-dom'
import { modules } from '../modules'
import { useAuth } from './auth'

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export default function Dashboard() {
  const { signOut } = useAuth()
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <section>
      <h1>{greeting()}</h1>
      <p className="muted">{today}</p>
      <div className="grid">
        {modules
          .filter((m) => m.DashboardCard)
          .map((m) => (
            <article key={m.id} className="card">
              <Link to={`/${m.id}`} className="card-head">
                {m.icon}
                <h2>{m.name}</h2>
              </Link>
              <m.DashboardCard />
            </article>
          ))}
      </div>
      {/* On PC sign out lives in the sidebar */}
      <button className="link-btn mobile-only" onClick={signOut}>Sign out</button>
    </section>
  )
}
