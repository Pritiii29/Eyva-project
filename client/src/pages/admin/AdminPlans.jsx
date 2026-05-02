import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Modal } from '../../components/Modal'

const initialPlans = [
  {
    id: 'p1',
    name: 'Premium Nutrition',
    duration: '12 weeks',
    price: '₹12,499',
    focus: 'Macros · Gut · Hydration',
  },
  {
    id: 'p2',
    name: 'Weight Management',
    duration: '8 weeks',
    price: '₹8,999',
    focus: 'Calorie deficit · Exercise sync',
  },
]

export default function AdminPlans() {
  const [plans, setPlans] = useState(initialPlans)
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState({
    name: '',
    duration: '',
    price: '',
    focus: '',
  })

  function savePlan() {
    if (!draft.name.trim()) return
    setPlans((prev) => [
      ...prev,
      {
        id: crypto.randomUUID?.() ?? String(Date.now()),
        ...draft,
      },
    ])
    setDraft({ name: '', duration: '', price: '', focus: '' })
    setOpen(false)
  }

  function removePlan(id) {
    setPlans((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Plans management
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Card grid with modal create/edit flows.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600"
        >
          <Plus className="h-4 w-4" />
          Add plan
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((p, i) => (
          <div
            key={p.id}
            className="group relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 animate-fade-in"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-teal-700 dark:text-teal-300">{p.price}</p>
              </div>
              <button
                type="button"
                className="rounded-lg p-2 text-slate-400 opacity-0 transition group-hover:opacity-100 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                title="Edit"
              >
                <Pencil className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{p.focus}</p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-400">
              Duration · {p.duration}
            </p>
            <button
              type="button"
              onClick={() => removePlan(p.id)}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400"
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          </div>
        ))}
      </div>

      <Modal
        open={open}
        title="Create consultation plan"
        onClose={() => setOpen(false)}
        footer={
          <>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm dark:border-slate-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={savePlan}
              className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white dark:bg-teal-500"
            >
              Save plan
            </button>
          </>
        }
      >
        <div className="space-y-4">
          {['name', 'duration', 'price', 'focus'].map((field) => (
            <label key={field} className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              {field.charAt(0).toUpperCase() + field.slice(1)}
              <input
                value={draft[field]}
                onChange={(e) => setDraft((d) => ({ ...d, [field]: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
              />
            </label>
          ))}
        </div>
      </Modal>
    </div>
  )
}
