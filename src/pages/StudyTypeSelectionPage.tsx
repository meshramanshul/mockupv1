import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const StudyTypeSelectionPage = () => {
  const navigate = useNavigate()
  const { projectId } = useParams<{ projectId: string }>()
  const [selectedStudyType, setSelectedStudyType] = useState<'quant' | 'qual' | null>(null)

  const handleStudyTypeChange = (type: 'quant' | 'qual') => {
    setSelectedStudyType(type)
    if (type === 'qual') {
      alert('Qual study workflow is work in progress.')
      return
    }
    // Navigate to study upload page
    navigate(`/projects/${projectId}/studies/new/upload`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Study</h1>
            <p className="text-gray-600">Select the type of study you want to create.</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-8 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Study Type</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleStudyTypeChange('quant')}
                  className={`border rounded-xl p-4 text-left transition-all ${
                    selectedStudyType === 'quant'
                      ? 'border-primary bg-primary/5 shadow-sm'
                      : 'border-gray-200 hover:border-primary'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">Quant Study</p>
                      <p className="text-sm text-gray-600 mt-1">Upload survey datasets and codeframes.</p>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary">
                      Available
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleStudyTypeChange('qual')}
                  className={`border rounded-xl p-4 text-left transition-all ${
                    selectedStudyType === 'qual'
                      ? 'border-gray-400 bg-gray-50'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">Qual Study</p>
                      <p className="text-sm text-gray-600 mt-1">IDI / FG uploads and transcripts (coming soon).</p>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-gray-200 text-gray-700">
                      WIP
                    </span>
                  </div>
                </button>
              </div>
              {selectedStudyType === 'qual' && (
                <div className="rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4 text-sm text-gray-600">
                  Qualitative study uploads are currently in development. Check back soon or proceed with a Quant study.
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="px-8 py-6 bg-gray-50 border-t border-gray-200 flex justify-end space-x-4">
              <button
                onClick={() => navigate(`/projects/${projectId}`)}
                className="px-6 py-2.5 rounded-lg font-medium border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default StudyTypeSelectionPage

