import { CalendarClock, ClipboardCheck, TrendingUp, Users } from 'lucide-react'
import { StatCard } from '../../components/StatCard'

export default function RecepDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Reception desk
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Coordinate appointments, plans, and omnichannel reminders.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total clients" value="248" hint="Synced from CRM" icon={Users} accent="teal" />
        <StatCard
          title="Today's appointments"
          value="9"
          hint="3 video · 6 clinic"
          icon={CalendarClock}
          accent="violet"
        />
        <StatCard
          title="Pending consultations"
          value="6"
          hint="Awaiting clinician notes"
          icon={ClipboardCheck}
          accent="amber"
        />
        <StatCard title="Active plans" value="132" hint="Renewals this week: 11" icon={TrendingUp} accent="rose" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Consultation progress
          </h2>
          <ul className="mt-4 space-y-4">
            {[
              { label: 'Intake reviewed', pct: 100 },
              { label: 'Plan delivered', pct: 72 },
              { label: 'Follow-ups scheduled', pct: 54 },
            ].map((row) => (
              <li key={row.label}>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-700 dark:text-slate-200">{row.label}</span>
                  <span className="font-medium text-teal-700 dark:text-teal-300">{row.pct}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 transition-all duration-500"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Coordination inbox
          </h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
              Client requested reschedule · WhatsApp thread linked.
            </p>
            <p className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
              Dietitian awaiting lab PDF · ping admin uploads.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
