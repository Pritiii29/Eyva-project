import { useState } from 'react'
import { FileUploadZone } from '../../components/FileUploadZone'
import { MOCK_CLIENTS } from '../../data/mock'
import { uploadFiles } from '../../services/api'
import { useAuth } from '../../contexts/AuthContext'

export default function AdminReports() {
  const { token } = useAuth()
  const [clientId, setClientId] = useState(MOCK_CLIENTS[0]?.id || '')
  const [files, setFiles] = useState([])
  const [msg, setMsg] = useState('')

  async function handleUpload(list) {
    setFiles(list)
    const res = await uploadFiles(list, clientId, token)
    setMsg(res.message || 'Uploaded')
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Reports upload
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Diet charts, lab PDFs, prescriptions — assign before upload completes.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Assign to client
          <select
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-600 dark:bg-slate-950 dark:text-white"
          >
            {MOCK_CLIENTS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-6">
          <FileUploadZone onFiles={handleUpload} />
        </div>

        {files.length ? (
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {files.map((f) => (
              <li key={f.name} className="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800/60">
                {f.name}
              </li>
            ))}
          </ul>
        ) : null}

        {msg ? (
          <p className="mt-4 text-sm font-medium text-teal-700 dark:text-teal-300">{msg}</p>
        ) : null}
      </div>
    </div>
  )
}
