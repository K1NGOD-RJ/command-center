import { Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { modules } from '../modules'
import { useAuth } from './auth'
import { supabase } from './supabase'
import Dashboard from './Dashboard'
import Layout from './Layout'
import Login from './Login'
import Setup from './Setup'

export default function App() {
  const { session } = useAuth()

  if (!supabase) return <Setup />
  if (session === undefined) return null
  if (!session) return <Login />

  return (
    <Layout>
      <Suspense fallback={<p className="muted">Loading…</p>}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          {modules.map((m) => (
            <Route key={m.id} path={`/${m.id}/*`} element={<m.Page />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
