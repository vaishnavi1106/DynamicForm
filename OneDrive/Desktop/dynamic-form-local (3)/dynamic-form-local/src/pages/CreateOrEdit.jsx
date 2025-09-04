import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import SchemaBuilder from '../components/SchemaBuilder'
import { createForm, getForm, updateForm } from '../utils/storage'

const CreateOrEdit = () => {
  const { id } = useParams()
  const nav = useNavigate()
  const existing = id ? getForm(id) : null

  const [schema, setSchema] = React.useState(existing?.schema)

  const handleSave = () => {
    if (!schema || !schema.sections?.some(s => s.fields.length > 0)) {
      alert('Please add at least one field before saving.')
      return
    }
    if (id) {
      updateForm(id, schema)
      alert('Form updated!')
      nav('/')
    } else {
      const newId = createForm(schema)
      alert(`Form created! Public link: ${location.origin}/fill/${newId}`)
      nav('/')
    }
  }

  return (
    <div className="max-w-6xl mx-auto font-poppins">
      <SchemaBuilder schema={schema} onChange={setSchema} onPreview={()=> nav('/preview', { state: { schema } })} onSave={handleSave}/>
    </div>
  )
}
export default CreateOrEdit
