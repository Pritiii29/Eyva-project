import { Bell, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ClientDashboard() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Your care hub</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Track plans, visits, and documents in one calm view.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-6 shadow-sm dark:border-teal-900/30 dark:from-teal-950/30 dark:to-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-800 dark:text-teal-300">
            Active plan
          </p>
          <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
            Premium Nutrition
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Week 6 of 12 · next review scheduled automatically.
          </p>
          <Link
            to="/client/plans"
            className="mt-5 inline-flex text-sm font-semibold text-teal-700 hover:text-teal-800 dark:text-teal-400"
          >
            View details →
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-violet-50 p-2 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300">
              <CalendarDays className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Next appointment
              </p>
              <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                Sat · May 02 · 10:30 AM
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Video consult · Dr. Admin
              </p>
              <Link
                to="/client/appointments"
                className="mt-4 inline-flex text-sm font-semibold text-teal-700 dark:text-teal-400"
              >
                Full timeline →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Notifications</h2>
        </div>
        <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <li className="rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-800/50">
            Lab report uploaded — available under Reports.
          </li>
          <li className="rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-800/50">
            Payment receipt emailed · Razorpay ID mirrored in Payments.
          </li>
        </ul>
      </div>
    </div>
  )
}
