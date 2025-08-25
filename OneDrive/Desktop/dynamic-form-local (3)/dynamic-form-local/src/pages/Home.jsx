import React from 'react'
import { Link } from 'react-router-dom'
import { listForms, deleteForm } from '../utils/storage'
import { Trash2, ExternalLink, Eye, Edit3, Plus, FileText, BarChart3 } from 'lucide-react'

const Home = () => {
  const [forms, setForms] = React.useState(listForms())

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this form? This action cannot be undone.')) {
      deleteForm(id)
      setForms(listForms())
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-gray-900 mb-2">Forms Dashboard</h1>
              <p className="text-gray-600">Create, manage, and track your forms efficiently</p>
            </div>
            <Link 
              to="/create" 
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md font-medium transition-colors duration-200 shadow-sm"
            >
              <Plus size={18} />
              New Form
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        {forms.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText size={20} className="text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Forms</p>
                  <p className="text-2xl font-semibold text-gray-900">{forms.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <BarChart3 size={20} className="text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Forms</p>
                  <p className="text-2xl font-semibold text-gray-900">{forms.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Eye size={20} className="text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Views</p>
                  <p className="text-2xl font-semibold text-gray-900">-</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Forms Section */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Your Forms</h2>
          </div>

          {forms.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No forms created</h3>
              <p className="text-gray-500 mb-6 max-w-sm mx-auto">
                Get started by creating your first form to collect responses and manage data.
              </p>
              <Link 
                to="/create" 
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md font-medium transition-colors duration-200"
              >
                <Plus size={18} />
                Create First Form
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {forms.map((form, index) => (
                <div key={form.id} className="p-6 hover:bg-gray-50 transition-colors duration-150">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText size={20} className="text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">
                          {form.schema.title}
                        </h3>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-sm text-gray-500">
                            ID: {form.id}
                          </span>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Active
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Link 
                        to={`/fill/${form.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors duration-200"
                        title="Share form"
                      >
                        <ExternalLink size={16} />
                        Share
                      </Link>
                      
                      <Link 
                        to={`/submissions/${form.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors duration-200"
                        title="View submissions"
                      >
                        <Eye size={16} />
                        View
                      </Link>
                      
                      <Link 
                        to={`/edit/${form.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors duration-200"
                        title="Edit form"
                      >
                        <Edit3 size={16} />
                        Edit
                      </Link>
                      
                      <button 
                        onClick={() => handleDelete(form.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-red-300 text-red-700 text-sm font-medium rounded-md hover:bg-red-50 transition-colors duration-200"
                        title="Delete form"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home