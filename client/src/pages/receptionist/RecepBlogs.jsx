import { Plus } from 'lucide-react'

export default function RecepBlogs() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Blogs / content
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Optional CMS-lite drafts for nutrition education.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white dark:bg-teal-500"
        >
          <Plus className="h-4 w-4" /> New article
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {[
          {
            title: 'Hydration cues for desk workers',
            status: 'Draft',
          },
          {
            title: 'Reading nutrition labels faster',
            status: 'Scheduled',
          },
        ].map((post) => (
          <article
            key={post.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <h3 className="font-semibold text-slate-900 dark:text-white">{post.title}</h3>
            <p className="mt-2 text-xs uppercase tracking-wide text-slate-500">{post.status}</p>
            <button
              type="button"
              className="mt-4 text-sm font-medium text-teal-700 hover:text-teal-800 dark:text-teal-400"
            >
              Continue editing →
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}
