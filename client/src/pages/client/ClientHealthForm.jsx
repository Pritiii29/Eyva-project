import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const STEPS = ['Basics', 'Medical history', 'Lifestyle', 'Goals']

export default function ClientHealthForm() {
  const [step, setStep] = useState(0)

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Health intake</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Multi-step assessment · autosave hooks ready on the backend.
        </p>
      </div>

      <div className="flex gap-2">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 flex-col gap-2">
            <div
              className={[
                'h-1.5 rounded-full transition',
                i <= step ? 'bg-teal-500' : 'bg-slate-200 dark:bg-slate-700',
              ].join(' ')}
            />
            <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              {label}
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {step === 0 && (
          <div className="space-y-4">
            <label className="block text-sm font-medium">
              Height (cm)
              <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-600 dark:bg-slate-950 dark:text-white" />
            </label>
            <label className="block text-sm font-medium">
              Weight (kg)
              <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-600 dark:bg-slate-950 dark:text-white" />
            </label>
          </div>
        )}
        {step === 1 && (
          <div className="space-y-4">
            <label className="block text-sm font-medium">
              Conditions / meds
              <textarea
                rows={4}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-600 dark:bg-slate-950 dark:text-white"
              />
            </label>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-4">
            <label className="block text-sm font-medium">
              Activity level
              <select className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-600 dark:bg-slate-950 dark:text-white">
              <option>Sedentary</option>
              <option>Moderate</option>
              <option>Very active</option>
              </select>
            </label>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-4">
            <label className="block text-sm font-medium">
              Primary goal
              <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-600 dark:bg-slate-950 dark:text-white" />
            </label>
          </div>
        )}

        <div className="mt-8 flex justify-between gap-3">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium disabled:opacity-40 dark:border-slate-600"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </button>
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white dark:bg-teal-500"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
            >
              Submit intake
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
