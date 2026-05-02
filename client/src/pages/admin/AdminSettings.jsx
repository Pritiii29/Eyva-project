export default function AdminSettings() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Clinic profile, branding, and integration keys.
        </p>
      </div>

      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Clinic name
          <input
            defaultValue="EWYA Care Nutrition"
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Razorpay key id (live)
          <input
            defaultValue="rzp_live_••••••••"
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-mono text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          WhatsApp Business API token
          <input
            type="password"
            defaultValue="••••••••"
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
          />
        </label>
        <button
          type="button"
          className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 dark:bg-teal-500"
        >
          Save changes
        </button>
      </div>
    </div>
  )
}
