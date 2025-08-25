import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { ThemeProvider } from './components/Theme'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import CreateOrEdit from './pages/CreateOrEdit'
import FillForm from './pages/FillForm'
import Submissions from './pages/Submissions'
import DynamicForm from './components/DynamicForm'

const PreviewPage = () => {
  const location = useLocation()
  const { schema } = location.state || {}
  if (!schema) return <div className="max-w-3xl mx-auto card p-6">No schema to preview. <Link to="/" className="underline text-brand ml-2">Back</Link></div>
  return (
    <div className="max-w-3xl mx-auto">
      <div className="card p-6 mb-4">
        <h1 className="text-xl font-bold">{schema.title}</h1>
        <p className="text-sm text-gray-500">{schema.description}</p>
      </div>
      <DynamicForm schema={schema} onSubmit={()=>{}} />
    </div>
  )
}

const Shell = ({ children }) => (
  <div>
    <header className="sticky top-0 z-40 bg-white/70 dark:bg-gray-900/70 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-brand">Dynamic Forms</Link>
        <nav className="text-sm flex items-center gap-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/create" className="hover:underline">Create</Link>
        </nav>
      </div>
    </header>
    <main className="px-4 py-6">{children}</main>
  </div>
)

const App = () => {
  return (
    <ThemeProvider>
      <ThemeToggle />
      <Shell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateOrEdit />} />
          <Route path="/edit/:id" element={<CreateOrEdit />} />
          <Route path="/fill/:id" element={<FillForm />} />
          <Route path="/submissions/:id" element={<Submissions />} />
          <Route path="/preview" element={<PreviewPage />} />
          <Route path="*" element={<div className="max-w-3xl mx-auto card p-6">Not found. <Link to="/" className="underline text-brand ml-2">Home</Link></div>} />
        </Routes>
      </Shell>
    </ThemeProvider>
  )
}

export default App
