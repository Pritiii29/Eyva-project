import { Mail, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '../../components/Badge'
import { Modal } from '../../components/Modal'

const PREVIEW = `Hi Ananya — reminder for tomorrow's video consult at 10:30 AM.
Quick checklist: fasting labs uploaded & hydration log filled.`

export default function RecepNotifications() {
  const [previewOpen, setPreviewOpen] = useState(false)
  const [channel, setChannel] = useState('email')

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Notifications</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Trigger templated outreach — delivery chips mirror ESP / WhatsApp APIs.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-slate-900 dark:text-white">Email</p>
            <Badge variant="success">Delivered · 98%</Badge>
          </div>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            SendGrid-ready payloads · bounce webhook subscribed.
          </p>
          <button
            type="button"
            onClick={() => {
              setChannel('email')
              setPreviewOpen(true)
            }}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
          >
            <Mail className="h-4 w-4" /> Send email
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-slate-900 dark:text-white">WhatsApp</p>
            <Badge variant="warning">Queued · 6</Badge>
          </div>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            Template namespace approved · interactive buttons stubbed.
          </p>
          <button
            type="button"
            onClick={() => {
              setChannel('whatsapp')
              setPreviewOpen(true)
            }}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" /> Send WhatsApp
          </button>
        </div>

        <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5 dark:border-violet-900/40 dark:from-violet-950/40 dark:to-slate-900">
          <p className="font-semibold text-violet-900 dark:text-violet-100">Unified timeline</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex justify-between gap-2">
              <span>Lab reminder</span>
              <Badge variant="neutral">Email ✓</Badge>
            </li>
            <li className="flex justify-between gap-2">
              <span>Appointment nudge</span>
              <Badge variant="neutral">WA ✓</Badge>
            </li>
          </ul>
        </div>
      </div>

      <Modal
        open={previewOpen}
        title={channel === 'email' ? 'Email preview' : 'WhatsApp preview'}
        onClose={() => setPreviewOpen(false)}
        footer={
          <>
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm dark:border-slate-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white dark:bg-teal-500"
            >
              Queue send
            </button>
          </>
        }
      >
        <pre className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100">
          {PREVIEW}
        </pre>
      </Modal>
    </div>
  )
}
