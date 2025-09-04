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
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900  rounded-lg font-poppins">
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header Section */}
        <div className="mb-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Forms Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Create, manage, and track your forms efficiently
              </p>
            </div>
            <Link
              to="/create"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-md hover:shadow-lg"
            >
              <Plus size={18} />
              New Form
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        {forms.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-xl flex items-center justify-center">
                  <FileText size={22} className="text-indigo-600 dark:text-indigo-300" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Forms</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{forms.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center">
                  <BarChart3 size={22} className="text-green-600 dark:text-green-300" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Forms</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{forms.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center">
                  <Eye size={22} className="text-purple-600 dark:text-purple-300" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Views</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">-</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Forms Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-black">
            <h2 className="text-lg font-semibold dark:text-white text-white">Your Forms</h2>
          </div>

          {forms.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText size={28} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No forms created</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm mx-auto">
                Get started by creating your first form to collect responses and manage data.
              </p>
              <Link
                to="/create"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-md hover:shadow-lg"
              >
                <Plus size={18} />
                Create First Form
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {forms.map((form) => (
                <div
                  key={form.id}
                  className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText size={20} className="text-indigo-600 dark:text-indigo-300" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                          {form.schema.title}
                        </h3>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            ID: {form.id}
                          </span>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300">
                            Active
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/fill/${form.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 text-sm font-medium rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-800 transition"
                        title="Share form"
                      >
                        <ExternalLink size={16} />
                        Share
                      </Link>

                      <Link
                        to={`/submissions/${form.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-300 text-sm font-medium rounded-lg hover:bg-purple-50 dark:hover:bg-purple-800 transition"
                        title="View submissions"
                      >
                        <Eye size={16} />
                        View
                      </Link>

                      <Link
                        to={`/edit/${form.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-lg hover:bg-blue-50 dark:hover:bg-blue-800 transition"
                        title="Edit form"
                      >
                        <Edit3 size={16} />
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(form.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-300 text-sm font-medium rounded-lg hover:bg-red-50 dark:hover:bg-red-800 transition"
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
