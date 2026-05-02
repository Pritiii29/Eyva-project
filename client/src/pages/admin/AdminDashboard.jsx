import { ClipboardList, IndianRupee, Users } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { StatCard } from '../../components/StatCard'
import { REVENUE_CHART } from '../../data/mock'

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Admin overview
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Clients, plans, and collections at a glance.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total clients"
          value="248"
          hint="+18 this month"
          icon={Users}
          accent="teal"
        />
        <StatCard
          title="Active plans"
          value="132"
          hint="Across all tiers"
          icon={ClipboardList}
          accent="violet"
        />
        <StatCard
          title="Monthly revenue"
          value="₹6.04L"
          hint="June projection"
          icon={IndianRupee}
          accent="amber"
        />
        <StatCard
          title="Consultations due"
          value="14"
          hint="Next 48 hours"
          icon={ClipboardList}
          accent="rose"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Revenue overview
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Gross collections · last 6 months
              </p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_CHART}>
                <defs>
                  <linearGradient id="fillRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                  }}
                  formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#0d9488"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#fillRev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Recent activity
          </h2>
          <ul className="mt-4 space-y-4">
            {[
              'Intake submitted · Neha Kapoor',
              'Plan upgraded · Rohit Mehta',
              'Report uploaded · Ananya Rao',
              'Payment captured · Razorpay',
            ].map((line) => (
              <li
                key={line}
                className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal-500" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
