import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { getForm } from '../utils/storage'

const Submissions = () => {
  const { id } = useParams()
  const form = getForm(id)

  if (!form) return <div className="max-w-3xl mx-auto card p-6">Form not found. <Link to="/" className="text-brand underline ml-2">Back</Link></div>

  const downloadAll = () => {
    const blob = new Blob([JSON.stringify(form.submissions, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${form.schema.title.replace(/\s+/g,'_')}_submissions.json`
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto font-poppins">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold">Submissions for "{form.schema.title}"</h1>
          <p className="text-sm text-gray-500">Total: {form.submissions.length}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={downloadAll} className="btn btn-primary">Download JSON</button>
          <Link to="/" className="btn btn-outline">Back</Link>
        </div>
      </div>

      {form.submissions.length === 0 ? (
        <div className="card p-8 text-center text-gray-500">No submissions yet.</div>
      ) : (
        <div className="space-y-4">
          {form.submissions.map(sub => (
            <div key={sub.id} className="card p-4">
              <div className="text-xs text-gray-500 mb-2">Submitted at: {new Date(sub.submittedAt).toLocaleString()}</div>
              <pre className="text-sm overflow-auto">{JSON.stringify(sub.data, null, 2)}</pre>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
export default Submissions
