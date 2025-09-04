import React, { useState } from 'react'
import { AlertCircle, Check, ChevronDown, ChevronRight, Save } from 'lucide-react'

const DynamicForm = ({ schema, onSubmit, showSteps=true }) => {
  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})
  const [currentStep, setCurrentStep] = useState(0)
  const [collapsed, setCollapsed] = useState({})
  const [toast, setToast] = useState(null)

  const updateField = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }))
  }

  const validateField = (field, value) => {
    if (field.required) {
      if (field.type === 'multiselect' && (!value || value.length === 0)) return `${field.label} is required`
      if (value === undefined || value === null || value === '') return `${field.label} is required`
    }
    if (field.type === 'email' && value && !/\S+@\S+\.\S+/.test(value)) return 'Enter a valid email'
    if (field.type === 'number' && value && isNaN(value)) return 'Enter a valid number'
    return null
  }

  const validateForm = () => {
    const newErr = {}
    let ok = true
    schema.sections.forEach(sec => sec.fields.forEach(f => {
      const err = validateField(f, formData[f.name])
      if (err) { newErr[f.name] = err; ok = false }
    }))
    setErrors(newErr)
    return ok
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateForm()) {
      setToast({ type: 'error', message: 'Fix errors before submitting' })
      setTimeout(()=> setToast(null), 3000)
      return
    }
    onSubmit && onSubmit(formData)
    setToast({ type: 'success', message: 'Submitted' })
    setTimeout(()=> setToast(null), 3000)
  }

  const renderField = (field) => {
    const value = formData[field.name] ?? (field.type==='checkbox' ? false : '')
    const err = errors[field.name]
    const base = `input ${err ? 'border-red-500' : ''}`
    switch(field.type) {
      case 'textarea':
        return <textarea className={base} rows={field.rows||4} placeholder={field.placeholder} value={value} onChange={e=> updateField(field.name, e.target.value)} />
      case 'select':
        return <select className={base} value={value} onChange={e=> updateField(field.name, e.target.value)}><option value="">Select...</option>{field.options?.map((o,i)=><option key={i} value={o}>{o}</option>)}</select>
      case 'multiselect':
        return <div className="space-y-2">{field.options?.map((o,i)=>(<label key={i} className="flex items-center gap-2"><input type="checkbox" checked={(value||[]).includes(o)} onChange={e=>{ const cur = value||[]; const nv = e.target.checked ? [...cur, o] : cur.filter(v=> v!==o); updateField(field.name, nv)}}/><span>{o}</span></label>))}</div>
      case 'radio':
        return <div className="space-y-2">{field.options?.map((o,i)=>(<label key={i} className="flex items-center gap-2"><input type="radio" name={field.name} checked={value===o} onChange={()=> updateField(field.name, o)}/><span>{o}</span></label>))}</div>
      case 'checkbox':
        return <label className="flex items-center gap-2"><input type="checkbox" checked={!!value} onChange={e=> updateField(field.name, e.target.checked)}/><span>{field.label}</span></label>
      case 'toggle':
        return <button type="button" onClick={()=> updateField(field.name, !value)} className={`relative inline-flex h-6 w-11 items-center rounded-full ${value ? 'bg-brand' : 'bg-gray-300 dark:bg-gray-600'}`}><span className={`inline-block h-4 w-4 transform rounded-full bg-white ${value ? 'translate-x-6' : 'translate-x-1'}`} /></button>
      case 'file':
        return <input className="block" type="file" onChange={e=> updateField(field.name, e.target.files[0])}/>
      default:
        return <input className={base} type={field.type} placeholder={field.placeholder} value={value} onChange={e=> updateField(field.name, e.target.value)} />
    }
  }

  return (
    <div>
      {showSteps && (
        <div className="card mb-4 p-4 flex items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {schema.sections.map((sec, idx)=> (
              <button key={sec.id} onClick={()=> setCurrentStep(idx)} className={`px-3 py-1 rounded-lg text-sm ${currentStep===idx ? 'bg-brand text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>{idx+1}. {sec.title}</button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {schema.sections.map((sec, si)=> {
          if (showSteps && si !== currentStep) return null
          const isCol = collapsed[sec.id]
          return (
            <div key={sec.id} className="card p-6 font-poppins">
              {sec.collapsible ? (
                <button type="button" onClick={()=> setCollapsed(prev=> ({...prev, [sec.id]: !prev[sec.id]}))} className="flex items-center justify-between w-full text-left mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{sec.title}</h3>
                    {sec.description && <p className="text-sm text-gray-500">{sec.description}</p>}
                  </div>
                  {isCol ? <ChevronRight/> : <ChevronDown/>}
                </button>
              ) : (
                <div className="mb-4">
                  <h3 className="text-lg font-semibold">{sec.title}</h3>
                  {sec.description && <p className="text-sm text-gray-500">{sec.description}</p>}
                </div>
              )}

              {!isCol && (
                <div className="space-y-4">
                  {sec.fields.map(f => (
                    <div key={f.id}>
                      <label className="label">{f.label}{f.required && <span className="text-red-600 ml-1">*</span>}</label>
                      {renderField(f)}
                      {errors[f.name] && <div className="flex items-center gap-2 mt-1 text-red-600 text-sm"><AlertCircle size={16}/>{errors[f.name]}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}

        <div className="flex items-center justify-between font-poppins">
          {showSteps && (
            <div>
              {currentStep>0 && <button type="button" onClick={()=> setCurrentStep(s=> s-1)} className="btn btn-outline">Previous</button>}
            </div>
          )}
          <div className="flex gap-2">
            {showSteps && currentStep<schema.sections.length-1 && <button type="button" onClick={()=> setCurrentStep(s=> s+1)} className="btn btn-primary">Next</button>}
            <button type="submit" className="btn btn-success"><Save size={16}/> Submit</button>
          </div>
        </div>
      </form>

      {toast && (
        <div className={`fixed bottom-6 right-6 p-3 rounded-xl shadow-soft ${toast.type==='success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
          <div className="flex items-center gap-2">{toast.type==='success' ? <Check size={16}/> : <AlertCircle size={16}/>} {toast.message}</div>
        </div>
      )}
    </div>
  )
}

export default DynamicForm
