import { CalendarMonth } from '../../components/CalendarMonth'
import { MOCK_APPOINTMENTS } from '../../data/mock'

export default function RecepCalendar() {
  const calendarEvents = MOCK_APPOINTMENTS.map((a) => ({
    ...a,
    title: a.title.replace(/^.*?—\s*/, ''),
  }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Calendar</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Dedicated scheduling surface · sync-ready endpoints.
        </p>
      </div>
      <CalendarMonth events={calendarEvents} />
    </div>
  )
}
