import { MessageCircle } from 'lucide-react'
import { Badge } from '../../components/Badge'
import { MOCK_CLIENTS } from '../../data/mock'

function statusVariant(s) {
  if (s === 'Active') return 'success'
  if (s === 'Pending') return 'warning'
  return 'neutral'
}

export default function RecepClients() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Clients</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Last activity surfaced for desk follow-ups.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/40">
            <tr>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Name</th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Plan</th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Status</th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                Last activity
              </th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {MOCK_CLIENTS.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                <td className="px-5 py-4 font-medium text-slate-900 dark:text-white">{c.name}</td>
                <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{c.plan}</td>
                <td className="px-5 py-4">
                  <Badge variant={statusVariant(c.status)}>{c.status}</Badge>
                </td>
                <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{c.lastActivity}</td>
                <td className="px-5 py-4">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Message
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
