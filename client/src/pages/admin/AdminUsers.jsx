import { Badge } from '../../components/Badge'

const users = [
  { name: 'Dr. Admin', email: 'admin@ewya.care', role: 'Admin', status: 'Active' },
  { name: 'Priya Sharma', email: 'desk@ewya.care', role: 'Receptionist', status: 'Active' },
  { name: 'Ananya Rao', email: 'client@ewya.care', role: 'Client', status: 'Invited' },
]

export default function AdminUsers() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Users management
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Provision admins, receptionists, and portal clients.
          </p>
        </div>
        <button
          type="button"
          className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
        >
          Invite user
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/40">
            <tr>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Name</th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Email</th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Role</th>
              <th className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {users.map((u) => (
              <tr key={u.email} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                <td className="px-5 py-4 font-medium text-slate-900 dark:text-white">{u.name}</td>
                <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{u.email}</td>
                <td className="px-5 py-4">
                  <Badge variant="brand">{u.role}</Badge>
                </td>
                <td className="px-5 py-4">
                  <Badge variant={u.status === 'Active' ? 'success' : 'warning'}>
                    {u.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
