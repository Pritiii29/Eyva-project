import { CheckCircle2, Receipt } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'

export default function PaymentSuccess() {
  const [params] = useSearchParams()
  const paymentId = params.get('payment_id') || 'pay_demo_success'
  const orderId = params.get('order_id') || 'order_demo_001'

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950">
      <div className="w-full max-w-lg animate-fade-in rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-xl dark:border-emerald-900/40 dark:bg-slate-900">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
          <CheckCircle2 className="h-9 w-9" strokeWidth={2} />
        </div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Payment successful
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Razorpay confirmed your transaction. A receipt has been queued to your email.
        </p>
        <div className="mt-8 rounded-2xl bg-slate-50 p-4 text-left dark:bg-slate-800/60">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
            <Receipt className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            Transaction details
          </div>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Payment ID</dt>
              <dd className="font-mono text-slate-900 dark:text-white">{paymentId}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Order ID</dt>
              <dd className="font-mono text-slate-900 dark:text-white">{orderId}</dd>
            </div>
          </dl>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/client/dashboard"
            className="inline-flex justify-center rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600"
          >
            Back to dashboard
          </Link>
          <Link
            to="/login"
            className="inline-flex justify-center rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Log out / Switch role
          </Link>
        </div>
      </div>
    </div>
  )
}
