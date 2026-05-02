import { CreditCard } from 'lucide-react'
import { Badge } from '../../components/Badge'
import { MOCK_PAYMENTS } from '../../data/mock'

export default function AdminPayments() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Payments</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Razorpay settlements mirrored with webhook status.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Captured (30d)
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">₹4.82L</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Pending auth
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">₹18.4k</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Refunds
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">₹2.1k</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <CreditCard className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <span className="font-semibold text-slate-900 dark:text-white">
            Razorpay transactions
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50/80 dark:bg-slate-800/40">
              <tr>
                <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  ID
                </th>
                <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Client
                </th>
                <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Amount
                </th>
                <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Status
                </th>
                <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MOCK_PAYMENTS.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                  <td className="px-5 py-4 font-mono text-xs text-slate-600 dark:text-slate-300">
                    {row.id}
                  </td>
                  <td className="px-5 py-4 text-slate-900 dark:text-white">{row.client}</td>
                  <td className="px-5 py-4 font-medium">{row.amount}</td>
                  <td className="px-5 py-4">
                    <Badge variant="success">{row.status}</Badge>
                  </td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
