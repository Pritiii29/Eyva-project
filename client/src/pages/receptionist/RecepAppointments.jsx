import { useState } from 'react'
import { CalendarMonth } from '../../components/CalendarMonth'
import { Modal } from '../../components/Modal'
import { MOCK_APPOINTMENTS } from '../../data/mock'
import { Badge } from '../../components/Badge'

export default function RecepAppointments() {
  const [modalOpen, setModalOpen] = useState(false)

  const calendarEvents = MOCK_APPOINTMENTS.map((a) => ({
    ...a,
    title: a.title.replace(/^.*?—\s*/, ''),
  }))

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Appointments</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Google Calendar–style grid with modal scheduling.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 dark:bg-teal-500"
        >
          Add appointment
        </button>
      </div>

      <CalendarMonth events={calendarEvents} />

      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Agenda list</h2>
        <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {MOCK_APPOINTMENTS.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{a.title}</p>
                <p className="text-xs text-slate-500">
                  {a.date} · {a.time}
                </p>
              </div>
              <Badge variant={a.status === 'Completed' ? 'neutral' : 'warning'}>{a.status}</Badge>
            </li>
          ))}
        </ul>
      </div>

      <Modal
        open={modalOpen}
        title="Schedule appointment"
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm dark:border-slate-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white dark:bg-teal-500"
            >
              Save
            </button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Client
            <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white">
              <option>Ananya Rao</option>
              <option>Rohit Mehta</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Status
            <select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white">
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Date
            <input
              type="date"
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Time
            <input
              type="time"
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
            />
          </label>
        </div>
      </Modal>
    </div>
  )
}
