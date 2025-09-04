import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { ThemeProvider } from './components/Theme'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import CreateOrEdit from './pages/CreateOrEdit'
import FillForm from './pages/FillForm'
import Submissions from './pages/Submissions'
import DynamicForm from './components/DynamicForm'

// Import Google Fonts Poppins in index.css (step below)
const PreviewPage = () => {
  const location = useLocation()
  const { schema } = location.state || {}
  if (!schema) return (
    <div className="max-w-3xl mx-auto card p-6">
      No schema to preview. 
      <Link to="/" className="ml-2 text-indigo-600 hover:text-indigo-800 font-medium">Back</Link>
    </div>
  )
  return (
    <div className="max-w-3xl mx-auto font-poppins">
      <div className="card p-6 mb-4 bg-white dark:bg-gray-800 shadow-md rounded-xl">
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">{schema.title}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">{schema.description}</p>
      </div>
      <DynamicForm schema={schema} onSubmit={() => {}} />
    </div>
  )
}

// Layout with header + sidebar styled
const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 font-poppins">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-indigo-600 to-indigo-800 text-white shadow-lg flex flex-col">
        <div className="px-6 py-5 font-extrabold text-lg tracking-wide border-b border-indigo-500">
          DashBoard
        </div>
        <nav className="flex flex-col p-4 gap-3 text-sm">
          <Link 
            to="/" 
            className="px-3 py-2 rounded-lg hover:bg-indigo-500 transition bg-black"
          >
            🏠 Home
          </Link>
          <Link 
            to="/create" 
            className="px-3 py-2 rounded-lg hover:bg-indigo-500 transition bg-black"
          >
            ➕ Create
          </Link>
          <Link 
            to="/submissions/1" 
            className="px-3 py-2 rounded-lg hover:bg-indigo-500 transition bg-black"
          >
            📄 Submissions
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <header className="h-14 bg-white dark:bg-gray-800 shadow-sm flex items-center justify-between px-6">
          <h1 className="text-base font-semibold text-gray-800 dark:text-gray-100">
            Dynamic Form Builder
          </h1>
          <ThemeToggle />
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

const App = () => {
  return (
    <ThemeProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateOrEdit />} />
          <Route path="/edit/:id" element={<CreateOrEdit />} />
          <Route path="/fill/:id" element={<FillForm />} />
          <Route path="/submissions/:id" element={<Submissions />} />
          <Route path="/preview" element={<PreviewPage />} />
          <Route 
            path="*" 
            element={
              <div className="max-w-3xl mx-auto card p-6 bg-white dark:bg-gray-800 shadow rounded-lg">
                Not found. 
                <Link to="/" className="ml-2 text-indigo-600 hover:text-indigo-800 font-medium">Home</Link>
              </div>
            } 
          />
        </Routes>
      </Layout>
    </ThemeProvider>
  )
}

export default App
