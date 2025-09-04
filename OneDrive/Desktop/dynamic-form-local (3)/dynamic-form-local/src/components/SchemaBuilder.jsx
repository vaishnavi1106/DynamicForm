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
    <div className="min-h-screen bg-gray-50 py-8 rounded-lg  font-poppins">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Form Builder</h2>
            <p className="text-sm text-gray-500">Design your dynamic forms with ease</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={onPreview} 
              className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-black-700 bg-pink-400 font-semibold hover:bg-gray-100 transition"
            >
              <Eye size={16}/> Preview
            </button>
            <button 
              onClick={()=> navigator.clipboard.writeText(JSON.stringify(schema, null, 2))} 
              className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 transition"
            >
              <Clipboard size={16}/> Copy JSON
            </button>
            <button 
              onClick={onSave} 
              className="inline-flex items-center gap-2 px-5 py-2 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-900 transition shadow"
            >
              Save Form
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Left Sidebar (Sections) */}
          <div className="bg-white shadow rounded-xl p-4 ">
            <div className="flex items-center justify-between mb-4 ">
              <h3 className="text-lg font-semibold">Sections</h3>
              <button 
                onClick={addSection} 
                className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
              >
                <Plus size={18}/>
              </button>
            </div>
            <div className="space-y-2">
              {schema.sections.map((s, i)=> (
                <button 
                  key={s.id} 
                  onClick={()=> setActive(i)} 
                  className={`w-full text-left px-4 py-2 rounded-lg border transition ${
                    i===active 
                      ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium' 
                      : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="truncate">{s.title}</div>
                  <div className="text-xs text-gray-500">{s.fields.length} fields</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Editor */}
          <div className="md:col-span-3 bg-white shadow rounded-xl p-6">
            
            {/* Form Metadata */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div>
                <label className="block text-sm font-semibold mb-1">Form Title</label>
                <input 
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 bg-white outline-none"
                  value={schema.title} 
                  onChange={e=> setSchema(prev=> ({...prev, title: e.target.value}))}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Description</label>
                <input 
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500  bg-white outline-none"
                  value={schema.description} 
                  onChange={e=> setSchema(prev=> ({...prev, description: e.target.value}))}
                />
              </div>
            </div>

            {current && (
              <>
                {/* Section Settings */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-1">Section Title</label>
                    <input 
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500  bg-white outline-none"
                      value={current.title} 
                      onChange={e=> updateSection(active, { title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Section Description</label>
                    <input 
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500  bg-white outline-none"
                      value={current.description} 
                      onChange={e=> updateSection(active, { description: e.target.value })}
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 mb-6">
                  <input 
                    type="checkbox" 
                    checked={current.collapsible} 
                    onChange={e=> updateSection(active, { collapsible: e.target.checked })}
                  />
                  <span className="text-sm">Collapsible</span>
                </label>

                {/* Fields Section */}
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold">Fields</h4>
                  <div className="relative">
                    <button 
                      onClick={()=> setShowTypes(v=>!v)} 
                      className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold transition"
                    >
                      <Plus size={16}/> Add Field
                    </button>
                    {showTypes && (
                      <div className="absolute right-0 mt-2 w-64 bg-white  font-mediumborder rounded-lg shadow-lg p-2 z-10">
                        {Object.keys(FIELD_TEMPLATES).map(type => (
                          <button 
                            key={type} 
                            onClick={()=> addField(active, type)} 
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100"
                          >
                            {FIELD_TEMPLATES[type].label || type} <span className="text-xs text-gray-500">({type})</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {current.fields.length === 0 ? (
                  <div className="text-center text-white py-12 border-2 border-dashed rounded-lg ">
                    No fields yet. Click <span className="font-medium">"Add Field"</span>.
                  </div>
                ) : (
                  <div className="space-y-4 ">
                    {current.fields.map((f, fi)=> (
                      <div key={f.id} className="border rounded-lg p-4 shadow-sm text-white">
                        <div className="flex items-center justify-between mb-3">
                          <div className="font-medium text-gray-800">{f.label} <span className="text-xs text-gray-500">({f.type})</span></div>
                          <button 
                            className="text-red-600 hover:text-red-800 transition" 
                            onClick={()=> removeField(active, fi)}
                          >
                            <Trash2 size={16}/>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                          <div>
                            <label className="block text-sm font-medium mb-1">Label</label>
                            <input 
                              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 bg-white text-black outline-none"
                              value={f.label} 
                              onChange={e=> updateField(active, fi, { label: e.target.value })}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Name (ID)</label>
                            <input 
                              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 bg-white text-black outline-none"
                              value={f.name} 
                              onChange={e=> updateField(active, fi, { name: e.target.value })}
                            />
                          </div>
                          {'placeholder' in f && (
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium mb-1">Placeholder</label>
                              <input 
                                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500  bg-white text-black outline-none"
                                value={f.placeholder} 
                                onChange={e=> updateField(active, fi, { placeholder: e.target.value })}
                              />
                            </div>
                          )}
                          {f.options && (
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium mb-1">Options (comma separated)</label>
                              <input 
                                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500  bg-white text-black outline-none"
                                value={f.options.join(', ')} 
                                onChange={e=> updateField(active, fi, { options: e.target.value.split(',').map(o=>o.trim()).filter(Boolean) })}
                              />
                            </div>
                          )}
                          <label className="inline-flex items-center gap-2">
                            <input 
                              type="checkbox" 
                              checked={f.required} 
                              onChange={e=> updateField(active, fi, { required: e.target.checked })}
                            />
                            <span className="text-sm text-red-500">Required</span>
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
    </div>
  )
}

export default SchemaBuilder
