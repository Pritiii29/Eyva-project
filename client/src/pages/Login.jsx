import { Activity, Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const ROLES = [
  { id: 'admin', label: 'Admin (Dietitian / Consultant)' },
  { id: 'receptionist', label: 'Receptionist (Manager + Reception)' },
  { id: 'client', label: 'Client (User)' },
]

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname

  const [email, setEmail] = useState('demo@ewya.care')
  const [password, setPassword] = useState('password')
  const [role, setRole] = useState('admin')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    await new Promise((r) => setTimeout(r, 400))
    login(email, password, role)
    const target =
      from ||
      (role === 'admin'
        ? '/admin/dashboard'
        : role === 'receptionist'
          ? '/receptionist/dashboard'
          : '/client/dashboard')
    navigate(target, { replace: true })
    setBusy(false)
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-slate-100 px-4 py-12 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(13,148,136,0.12),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(99,102,241,0.12),transparent_40%)]" />
      <div className="relative w-full max-w-md animate-fade-in">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-600 text-xl font-bold text-white shadow-lg shadow-teal-600/25">
            <Activity className="h-8 w-8" strokeWidth={2.2} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            EWYA Care Console
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            JWT-ready authentication UI · role-based dashboards
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/90"
        >
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Role
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-teal-500/30 focus:border-teal-500 focus:ring-4 dark:border-slate-600 dark:bg-slate-950 dark:text-white"
            >
              {ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-5 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Email
            <div className="relative mt-2">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none ring-teal-500/30 focus:border-teal-500 focus:ring-4 dark:border-slate-600 dark:bg-slate-950 dark:text-white"
                placeholder="you@clinic.com"
              />
            </div>
          </label>

          <label className="mt-5 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Password
            <div className="relative mt-2">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none ring-teal-500/30 focus:border-teal-500 focus:ring-4 dark:border-slate-600 dark:bg-slate-950 dark:text-white"
                placeholder="••••••••"
              />
            </div>
          </label>

          <button
            type="submit"
            disabled={busy}
            className="mt-8 w-full rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition hover:bg-teal-700 disabled:opacity-60 dark:bg-teal-500 dark:hover:bg-teal-600"
          >
            {busy ? 'Signing in…' : 'Sign in'}
          </button>

          <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Demo only — tokens stored in{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 dark:bg-slate-800">
              localStorage
            </code>
          </p>
        </form>
      </div>
    </div>
  )
}
