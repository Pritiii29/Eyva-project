import { Badge } from '../../components/Badge'

export default function ClientPlans() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">My plans</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Purchased packages with renewal cues.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Premium Nutrition
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Macros coaching · GI-friendly menus · weekly check-ins.
            </p>
          </div>
          <Badge variant="success">Active</Badge>
        </div>
        <dl className="mt-6 grid gap-4 border-t border-slate-100 pt-6 text-sm dark:border-slate-800 sm:grid-cols-3">
          <div>
            <dt className="text-slate-500">Purchased</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">Apr 12, 2026</dd>
          </div>
          <div>
            <dt className="text-slate-500">Renewal window</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">Jul 01 – Jul 14</dd>
          </div>
          <div>
            <dt className="text-slate-500">Coach</dt>
            <dd className="mt-1 font-medium text-slate-900 dark:text-white">Dr. Admin</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
