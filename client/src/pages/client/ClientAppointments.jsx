const items = [
  { title: 'Initial assessment', date: 'Apr 05 · Completed', tone: 'bg-slate-200 dark:bg-slate-700' },
  { title: 'Nutrition coaching call', date: 'Apr 18 · Completed', tone: 'bg-slate-200 dark:bg-slate-700' },
  {
    title: 'Follow-up consult',
    date: 'May 02 · Upcoming · 10:30 AM',
    tone: 'bg-teal-500',
  },
]

export default function ClientAppointments() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Appointments</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Vertical timeline tuned for thumb-friendly mobile scrolling.
        </p>
      </div>

      <ol className="relative ms-3 border-l border-slate-200 dark:border-slate-700">
        {items.map((ev, i) => (
          <li key={ev.title} className="mb-10 ml-8">
            <span
              className={`absolute -left-[9px] mt-1.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white dark:ring-slate-950 ${ev.tone}`}
            />
            <h3 className="font-semibold text-slate-900 dark:text-white">{ev.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{ev.date}</p>
            {i === items.length - 1 ? (
              <button
                type="button"
                className="mt-3 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white dark:bg-teal-500"
              >
                Join video room
              </button>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}
