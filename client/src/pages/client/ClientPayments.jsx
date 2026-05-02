import { Link } from 'react-router-dom'
import { MOCK_PAYMENTS } from '../../data/mock'
import { Badge } from '../../components/Badge'

export default function ClientPayments() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Payments</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Razorpay-backed ledger filtered for this member.
          </p>
        </div>
        <Link
          to="/payment/success?payment_id=demo_pay&order_id=demo_ord"
          className="text-sm font-semibold text-teal-700 hover:text-teal-800 dark:text-teal-400"
        >
          View success UI demo →
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50/80 dark:bg-slate-800/40">
            <tr>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Description</th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Amount</th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Status</th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {MOCK_PAYMENTS.map((row) => (
              <tr key={row.id}>
                <td className="px-5 py-4 text-slate-900 dark:text-white">{row.client}</td>
                <td className="px-5 py-4 font-medium">{row.amount}</td>
                <td className="px-5 py-4">
                  <Badge variant="success">{row.status}</Badge>
                </td>
                <td className="px-5 py-4 text-slate-500">{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
