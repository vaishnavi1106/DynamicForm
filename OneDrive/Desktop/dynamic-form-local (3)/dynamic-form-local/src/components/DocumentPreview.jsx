// components/DocumentPreview.jsx
import React, { useState } from 'react';
import { FileText, Download, X, Eye } from 'lucide-react';

const DocumentPreview = ({ submission }) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Check if submission has file data
  const hasFile = submission.data && Object.values(submission.data).some(
    value => value instanceof File || (typeof value === 'string' && value.startsWith('blob:'))
  );

  if (!hasFile) {
    return (
      <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg text-center">
        <FileText className="mx-auto text-gray-400 mb-2" size={24} />
        <p className="text-sm text-gray-500 dark:text-gray-400">No document available</p>
      </div>
    );
  }

  const handleDownload = () => {
    // Implement download functionality
    console.log('Download document');
  };

  return (
    <div className='font-poppins'>
      <button
        onClick={() => setIsPreviewOpen(true)}
        className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium font-poppins"
      >
        <Eye size={16} className="mr-1" />
        Preview Document
      </button>

      {isPreviewOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 font-poppins">
          <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-4xl h-full max-h-screen overflow-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold">Document Preview</h3>
              <button
                onClick={() => setIsPreviewOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 font-poppins">
              {/* PDF viewer placeholder - in a real app you would use a PDF viewer library */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <FileText className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-500 mb-4">PDF preview would be displayed here</p>
                  <button
                    onClick={handleDownload}
                    className="flex items-center mx-auto text-blue-600 hover:text-blue-800 font-medium"
                  >
                    <Download size={16} className="mr-1" />
                    Download Document
                  </button>
                </div>
              </div>
              
              {/* Form data summary */}
              <div className="mt-6 font-poppins">
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-3">Submitted Data</h4>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <pre className="text-sm overflow-auto max-h-40">
                    {JSON.stringify(submission.data, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentPreview;