import React, { useState, useEffect } from 'react'
import { Plus, Eye, Clipboard, Trash2 } from 'lucide-react'

const FIELD_TEMPLATES = {
  text: { type: 'text', label: 'Text', placeholder: 'Enter text', required: false },
  number: { type: 'number', label: 'Number', placeholder: 'Enter number', required: false },
  email: { type: 'email', label: 'Email', placeholder: 'Enter email', required: false },
  textarea: { type: 'textarea', label: 'Textarea', placeholder: 'Enter details', rows: 4, required: false },
  select: { type: 'select', label: 'Select', options: ['Option 1', 'Option 2'], required: false },
  multiselect: { type: 'multiselect', label: 'Multi Select', options: ['One', 'Two', 'Three'], required: false },
  checkbox: { type: 'checkbox', label: 'I agree', required: false },
  radio: { type: 'radio', label: 'Choose one', options: ['A','B','C'], required: false },
  toggle: { type: 'toggle', label: 'Enable feature', required: false },
  date: { type: 'date', label: 'Date', required: false },
  file: { type: 'file', label: 'Upload file', accept: '*', required: false },
}

const SchemaBuilder = ({ schema: incoming, onChange, onPreview, onSave }) => {
  const [schema, setSchema] = useState(incoming ?? {
    title: 'My Dynamic Form',
    description: 'A dynamically generated form',
    sections: [{ id: 's1', title: 'General Information', description: 'Basic information', collapsible: true, fields: [] }]
  })
  const [active, setActive] = useState(0)
  const [showTypes, setShowTypes] = useState(false)

  useEffect(()=> { onChange && onChange(schema) }, [schema])

  const addSection = () => {
    setSchema(prev => ({
      ...prev,
      sections: [...prev.sections, { id: `s_${Date.now()}`, title: `Section ${prev.sections.length+1}`, description: 'New section', collapsible: true, fields: [] }]
    }))
    setActive(schema.sections.length)
  }

  const updateSection = (idx, patch) => {
    setSchema(prev => ({ ...prev, sections: prev.sections.map((s,i)=> i===idx ? { ...s, ...patch } : s) }))
  }

  const addField = (idx, type) => {
    const t = FIELD_TEMPLATES[type]
    const nf = { ...t, id: `f_${Date.now()}`, name: `${type}_${Date.now()}` }
    setSchema(prev => ({ ...prev, sections: prev.sections.map((s,i)=> i===idx ? { ...s, fields: [...s.fields, nf] } : s) }))
    setShowTypes(false)
  }

  const updateField = (sidx, fidx, patch) => {
    setSchema(prev => ({
      ...prev,
      sections: prev.sections.map((s,i)=> i===sidx ? { ...s, fields: s.fields.map((f,j)=> j===fidx ? { ...f, ...patch } : f) } : s)
    }))
  }

  const removeField = (sidx, fidx) => {
    setSchema(prev => ({ ...prev, sections: prev.sections.map((s,i)=> i===sidx ? { ...s, fields: s.fields.filter((_,j)=> j!==fidx) } : s) }))
  }

  const current = schema.sections[active]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Form Builder</h2>
          <p className="text-sm text-gray-500">Design your dynamic form</p>
        </div>
        <div className="flex gap-2">
          <button onClick={onPreview} className="btn btn-outline"><Eye size={16}/> Preview</button>
          <button onClick={()=> navigator.clipboard.writeText(JSON.stringify(schema, null, 2))} className="btn btn-outline"><Clipboard size={16}/> Copy JSON</button>
          <button onClick={onSave} className="btn btn-primary">Save Form</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Sections</h3>
            <button onClick={addSection} className="btn btn-outline px-2 py-1"><Plus size={16}/></button>
          </div>
          <div className="space-y-2">
            {schema.sections.map((s, i)=> (
              <button key={s.id} onClick={()=> setActive(i)} className={`w-full text-left px-3 py-2 rounded-xl border ${i===active ? 'border-brand bg-brand-50 text-brand-800' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
                <div className="font-medium truncate">{s.title}</div>
                <div className="text-xs text-gray-500">{s.fields.length} fields</div>
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 card p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="label">Form Title</label>
              <input className="input" value={schema.title} onChange={e=> setSchema(prev=> ({...prev, title: e.target.value}))}/>
            </div>
            <div>
              <label className="label">Description</label>
              <input className="input" value={schema.description} onChange={e=> setSchema(prev=> ({...prev, description: e.target.value}))}/>
            </div>
          </div>

          {current && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="label">Section Title</label>
                  <input className="input" value={current.title} onChange={e=> updateSection(active, { title: e.target.value })}/>
                </div>
                <div>
                  <label className="label">Section Description</label>
                  <input className="input" value={current.description} onChange={e=> updateSection(active, { description: e.target.value })}/>
                </div>
              </div>
              <label className="inline-flex items-center gap-2 mb-6">
                <input type="checkbox" checked={current.collapsible} onChange={e=> updateSection(active, { collapsible: e.target.checked })}/>
                <span className="text-sm">Collapsible</span>
              </label>

              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold">Fields</h4>
                <div className="relative">
                  <button onClick={()=> setShowTypes(v=>!v)} className="btn btn-success"><Plus size={16}/> Add Field</button>
                  {showTypes && (
                    <div className="absolute right-0 mt-2 w-64 card p-2 z-10">
                      {Object.keys(FIELD_TEMPLATES).map(type => (
                        <button key={type} onClick={()=> addField(active, type)} className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                          {FIELD_TEMPLATES[type].label || type} <span className="text-xs text-gray-500">({type})</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {current.fields.length === 0 ? (
                <div className="text-center text-gray-500 py-12">No fields yet. Click "Add Field".</div>
              ) : (
                <div className="space-y-4">
                  {current.fields.map((f, fi)=> (
                    <div key={f.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-medium">{f.label} <span className="text-xs text-gray-500">({f.type})</span></div>
                        <button className="text-red-600 hover:underline" onClick={()=> removeField(active, fi)}><Trash2 size={16}/></button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="label">Label</label>
                          <input className="input" value={f.label} onChange={e=> updateField(active, fi, { label: e.target.value })}/>
                        </div>
                        <div>
                          <label className="label">Name (ID)</label>
                          <input className="input" value={f.name} onChange={e=> updateField(active, fi, { name: e.target.value })}/>
                        </div>
                        {'placeholder' in f && (
                          <div className="md:col-span-2">
                            <label className="label">Placeholder</label>
                            <input className="input" value={f.placeholder} onChange={e=> updateField(active, fi, { placeholder: e.target.value })}/>
                          </div>
                        )}
                        {f.options && (
                          <div className="md:col-span-2">
                            <label className="label">Options (comma separated)</label>
                            <input className="input" value={f.options.join(', ')} onChange={e=> updateField(active, fi, { options: e.target.value.split(',').map(o=>o.trim()).filter(Boolean) })}/>
                          </div>
                        )}
                        <label className="inline-flex items-center gap-2">
                          <input type="checkbox" checked={f.required} onChange={e=> updateField(active, fi, { required: e.target.checked })}/>
                          <span className="text-sm">Required</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default SchemaBuilder
