import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { getForm, addSubmission } from '../utils/storage'
import DynamicForm from '../components/DynamicForm'

const FillForm = () => {
  const { id } = useParams()
  const form = getForm(id)

  if (!form) {
    return <div className="max-w-3xl mx-auto card p-6">Form not found. <Link to="/" className="text-brand underline ml-2">Back</Link></div>
  }

  return (
    <div className="max-w-3xl mx-auto font-poppins">
      <div className="card p-6 mb-4">
        <h1 className="text-xl font-bold">{form.schema.title}</h1>
        <p className="text-sm text-gray-500">{form.schema.description}</p>
      </div>
      <DynamicForm
        schema={form.schema}
        onSubmit={(data)=> {
          addSubmission(id, data)
          alert('Thanks! Your response has been recorded.')
        }}
      />
    </div>
  )
}
export default FillForm
