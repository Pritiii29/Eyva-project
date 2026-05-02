import { Download } from 'lucide-react'

const files = [
  { name: 'Week-4-progress.pdf', date: 'Apr 28, 2026', type: 'Report' },
  { name: 'Prescription-May.pdf', date: 'Apr 22, 2026', type: 'Prescription' },
]

export default function ClientReports() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Reports</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Signed URLs placeholder · integrate with your storage bucket.
        </p>
      </div>

      <ul className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm dark:divide-slate-800 dark:border-slate-700 dark:bg-slate-900">
        {files.map((f) => (
          <li key={f.name} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">{f.name}</p>
              <p className="text-xs text-slate-500">
                {f.type} · {f.date}
              </p>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800"
            >
              <Download className="h-4 w-4" /> Download
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
