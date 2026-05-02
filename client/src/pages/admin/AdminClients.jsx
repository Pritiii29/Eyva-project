import { Eye, Upload } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '../../components/Badge'
import { Modal } from '../../components/Modal'
import { MOCK_CLIENTS } from '../../data/mock'

function statusVariant(s) {
  if (s === 'Active') return 'success'
  if (s === 'Pending') return 'warning'
  if (s === 'Completed') return 'neutral'
  return 'brand'
}

export default function AdminClients() {
  const [modalClient, setModalClient] = useState(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Clients</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Directory with plan attachment and reporting shortcuts.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/40">
              <tr>
                <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Name
                </th>
                <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Plan
                </th>
                <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Status
                </th>
                <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MOCK_CLIENTS.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                  <td className="px-5 py-4 font-medium text-slate-900 dark:text-white">
                    {c.name}
                  </td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{c.plan}</td>
                  <td className="px-5 py-4">
                    <Badge variant={statusVariant(c.status)}>{c.status}</Badge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setModalClient(c)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Eye className="h-3.5 w-3.5" /> View
                      </button>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600"
                      >
                        <Upload className="h-3.5 w-3.5" /> Upload report
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={Boolean(modalClient)}
        title={modalClient ? modalClient.name : ''}
        onClose={() => setModalClient(null)}
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalClient(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium dark:border-slate-600"
            >
              Close
            </button>
            <button
              type="button"
              className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white dark:bg-teal-500"
            >
              Open intake
            </button>
          </>
        }
      >
        {modalClient ? (
          <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <p>
              <span className="font-medium text-slate-900 dark:text-white">Plan:</span>{' '}
              {modalClient.plan}
            </p>
            <p>
              <span className="font-medium text-slate-900 dark:text-white">Status:</span>{' '}
              {modalClient.status}
            </p>
            <p className="text-xs text-slate-500">
              Hook this modal to your intake API · JWT{' '}
              <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">Bearer</code>
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
