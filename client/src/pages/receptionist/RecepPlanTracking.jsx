import { Check } from 'lucide-react'
import { Badge } from '../../components/Badge'

const rows = [
  {
    client: 'Ananya Rao',
    plan: 'Premium Nutrition',
    stage: 'Week 6 · Meal adherence',
    pct: 68,
    purchase: 'Paid',
  },
  {
    client: 'Rohit Mehta',
    plan: 'Weight Management',
    stage: 'Week 2 · Baseline labs',
    pct: 32,
    purchase: 'Pending invoice',
  },
]

export default function RecepPlanTracking() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Plan tracking</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Purchase status plus milestone timeline per engagement.
        </p>
      </div>

      <div className="space-y-6">
        {rows.map((r) => (
          <div
            key={r.client}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">{r.client}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">{r.plan}</p>
              </div>
              <Badge variant={r.purchase === 'Paid' ? 'success' : 'warning'}>{r.purchase}</Badge>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-300">{r.stage}</span>
                <span className="font-semibold text-teal-700 dark:text-teal-300">{r.pct}%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-teal-500 transition-all"
                  style={{ width: `${r.pct}%` }}
                />
              </div>
            </div>

            <ol className="mt-6 grid gap-4 border-t border-slate-100 pt-6 dark:border-slate-800 sm:grid-cols-4">
              {['Purchased', 'Onboarding', 'Active coaching', 'Closing review'].map((step, i) => {
                const done = r.pct >= (i + 1) * 25
                return (
                  <li key={step} className="flex gap-3 text-sm">
                    <span
                      className={[
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold',
                        done
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-200 text-slate-400 dark:border-slate-700',
                      ].join(' ')}
                    >
                      {done ? <Check className="h-4 w-4" /> : i + 1}
                    </span>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{step}</p>
                      <p className="text-xs text-slate-500">Auto milestones · editable</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>
    </div>
  )
}
