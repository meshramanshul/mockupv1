import { useState, ChangeEvent, DragEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useApp } from '../context/AppContext'

const StudyUploadPage = () => {
  const navigate = useNavigate()
  const { projectId } = useParams<{ projectId: string }>()
  const { createStudy } = useApp()
  const [studyName, setStudyName] = useState<string>('')
  const [studyDescription, setStudyDescription] = useState<string>('')
  const [surveyFile, setSurveyFile] = useState<File | null>(null)
  const [codeframeFile, setCodeframeFile] = useState<File | null>(null)
  const [studyContext, setStudyContext] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [errors, setErrors] = useState<{
    studyName?: string
    studyDescription?: string
    surveyFile?: string
    codeframeFile?: string
  }>({})
  const [dragActive, setDragActive] = useState<{
    survey: boolean
    codeframe: boolean
  }>({ survey: false, codeframe: false })

  const handleStudyNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setStudyName(e.target.value)
    if (errors.studyName) {
      setErrors(prev => ({ ...prev, studyName: undefined }))
    }
  }

  const handleStudyDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setStudyDescription(e.target.value)
    if (errors.studyDescription) {
      setErrors(prev => ({ ...prev, studyDescription: undefined }))
    }
  }

  const handleSurveyFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
        setSurveyFile(file)
        if (errors.surveyFile) {
          setErrors(prev => ({ ...prev, surveyFile: undefined }))
        }
      } else {
        setErrors(prev => ({ ...prev, surveyFile: 'Please upload a CSV or Excel file' }))
      }
    }
  }

  const handleCodeframeFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.name.endsWith('.json')) {
        setCodeframeFile(file)
        if (errors.codeframeFile) {
          setErrors(prev => ({ ...prev, codeframeFile: undefined }))
        }
      } else {
        setErrors(prev => ({ ...prev, codeframeFile: 'Please upload a JSON file' }))
      }
    }
  }

  const handleDrag = (e: DragEvent, type: 'survey' | 'codeframe') => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(prev => ({ ...prev, [type]: true }))
    } else if (e.type === 'dragleave') {
      setDragActive(prev => ({ ...prev, [type]: false }))
    }
  }

  const handleDrop = (e: DragEvent, type: 'survey' | 'codeframe') => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(prev => ({ ...prev, [type]: false }))

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (type === 'survey') {
        if (file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
          setSurveyFile(file)
          if (errors.surveyFile) {
            setErrors(prev => ({ ...prev, surveyFile: undefined }))
          }
        } else {
          setErrors(prev => ({ ...prev, surveyFile: 'Please upload a CSV or Excel file' }))
        }
      } else {
        if (file.name.endsWith('.json')) {
          setCodeframeFile(file)
          if (errors.codeframeFile) {
            setErrors(prev => ({ ...prev, codeframeFile: undefined }))
          }
        } else {
          setErrors(prev => ({ ...prev, codeframeFile: 'Please upload a JSON file' }))
        }
      }
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {}

    if (!studyName.trim()) {
      newErrors.studyName = 'Study name is required'
    }

    if (!studyDescription.trim()) {
      newErrors.studyDescription = 'Study description is required'
    }

    if (!surveyFile) {
      newErrors.surveyFile = 'Survey data file is required'
    }

    // Codeframe file is optional, so no validation needed

    setErrors(newErrors)
    return Object.values(newErrors).every(value => value === undefined)
  }

  const handleRunAnalysis = async () => {
    if (!validateForm() || !projectId) {
      return
    }

    setIsProcessing(true)
    
    // Create the study
    const newStudy = createStudy(
      projectId,
      studyName.trim(),
      studyDescription.trim(),
      'quantitative'
    )

    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false)
      navigate(`/projects/${projectId}/studies/${newStudy.id}`)
    }, 2000)
  }

  const removeFile = (type: 'survey' | 'codeframe') => {
    if (type === 'survey') {
      setSurveyFile(null)
    } else {
      setCodeframeFile(null)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Quant Study</h1>
            <p className="text-gray-600">Set up your quantitative study and upload the required files.</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-8 space-y-10">
              {/* Study Details */}
              <div className="space-y-6">
                <div>
                  <label htmlFor="study-name" className="block text-sm font-semibold text-gray-900 mb-2">
                    Quant Study Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="study-name"
                    name="study-name"
                    value={studyName}
                    onChange={handleStudyNameChange}
                    placeholder="e.g., Customer Journey Quant Study"
                    className={`mt-1 block w-full rounded-lg border ${
                      errors.studyName ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                    } shadow-sm sm:text-sm px-4 py-3 transition-colors`}
                  />
                  {errors.studyName && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.studyName}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="study-description" className="block text-sm font-semibold text-gray-900 mb-2">
                    Study Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="study-description"
                    name="study-description"
                    rows={3}
                    value={studyDescription}
                    onChange={handleStudyDescriptionChange}
                    placeholder="Describe the study objectives and scope."
                    className={`mt-1 block w-full rounded-lg border ${
                      errors.studyDescription ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                    } shadow-sm sm:text-sm px-4 py-3 transition-colors resize-none`}
                  />
                  {errors.studyDescription && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.studyDescription}
                    </p>
                  )}
                </div>
              </div>

              <div className="border-t border-gray-200"></div>

              {/* Survey Data Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Upload Survey Data (CSV/Excel) <span className="text-red-500">*</span>
                </label>
                
                {!surveyFile ? (
                  <div
                    onDragEnter={(e) => handleDrag(e, 'survey')}
                    onDragLeave={(e) => handleDrag(e, 'survey')}
                    onDragOver={(e) => handleDrag(e, 'survey')}
                    onDrop={(e) => handleDrop(e, 'survey')}
                    className={`relative mt-2 flex flex-col items-center justify-center px-6 py-12 border-2 ${
                      errors.surveyFile
                        ? 'border-red-300 bg-red-50'
                        : dragActive.survey
                        ? 'border-primary bg-primary/5'
                        : 'border-dashed border-gray-300 bg-gray-50'
                    } rounded-xl transition-all duration-200 cursor-pointer hover:border-primary hover:bg-primary/5 group`}
                  >
                    <input
                      id="survey-file"
                      name="survey-file"
                      type="file"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept=".csv,.xlsx,.xls"
                      onChange={handleSurveyFileChange}
                    />
                    <div className="flex flex-col items-center space-y-4">
                      <div className={`p-4 rounded-full ${
                        dragActive.survey ? 'bg-primary/20' : 'bg-gray-100'
                      } transition-colors`}>
                        <svg
                          className={`w-8 h-8 ${dragActive.survey ? 'text-primary' : 'text-gray-400'} transition-colors`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          <span className="text-primary group-hover:text-primary-dark">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">CSV, XLSX files up to 10MB</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-2 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 flex-1 min-w-0">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{surveyFile.name}</p>
                          <p className="text-xs text-gray-500">{formatFileSize(surveyFile.size)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile('survey')}
                        className="ml-4 flex-shrink-0 p-2 text-gray-400 hover:text-red-600 transition-colors"
                        type="button"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
                {errors.surveyFile && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.surveyFile}
                  </p>
                )}
              </div>

              <div className="border-t border-gray-200"></div>

              {/* Codeframe Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Upload Codeframe (JSON)
                </label>
                
                {!codeframeFile ? (
                  <div
                    onDragEnter={(e) => handleDrag(e, 'codeframe')}
                    onDragLeave={(e) => handleDrag(e, 'codeframe')}
                    onDragOver={(e) => handleDrag(e, 'codeframe')}
                    onDrop={(e) => handleDrop(e, 'codeframe')}
                    className={`relative mt-2 flex flex-col items-center justify-center px-6 py-12 border-2 ${
                      errors.codeframeFile
                        ? 'border-red-300 bg-red-50'
                        : dragActive.codeframe
                        ? 'border-primary bg-primary/5'
                        : 'border-dashed border-gray-300 bg-gray-50'
                    } rounded-xl transition-all duration-200 cursor-pointer hover:border-primary hover:bg-primary/5 group`}
                  >
                    <input
                      id="codeframe-file"
                      name="codeframe-file"
                      type="file"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept=".json"
                      onChange={handleCodeframeFileChange}
                    />
                    <div className="flex flex-col items-center space-y-4">
                      <div className={`p-4 rounded-full ${
                        dragActive.codeframe ? 'bg-primary/20' : 'bg-gray-100'
                      } transition-colors`}>
                        <svg
                          className={`w-8 h-8 ${dragActive.codeframe ? 'text-primary' : 'text-gray-400'} transition-colors`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          <span className="text-primary group-hover:text-primary-dark">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">JSON file with theme taxonomy</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-2 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 flex-1 min-w-0">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{codeframeFile.name}</p>
                          <p className="text-xs text-gray-500">{formatFileSize(codeframeFile.size)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile('codeframe')}
                        className="ml-4 flex-shrink-0 p-2 text-gray-400 hover:text-red-600 transition-colors"
                        type="button"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
                {errors.codeframeFile && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.codeframeFile}
                  </p>
                )}
              </div>

              <div className="border-t border-gray-200"></div>

              {/* Study Context */}
              <div>
                <label htmlFor="study-context" className="block text-sm font-semibold text-gray-900 mb-2">
                  Quant Study Context
                </label>
                <p className="text-xs text-gray-500 mb-3">Provide additional context for the AI Agent</p>
                <textarea
                  id="study-context"
                  name="study-context"
                  rows={6}
                  className="mt-1 block w-full rounded-lg border border-gray-300 shadow-sm focus:ring-primary focus:border-primary sm:text-sm px-4 py-3 resize-none transition-colors"
                  placeholder="e.g., Research objectives, brand guidelines, specific focus areas, target audience demographics, key questions to explore..."
                  value={studyContext}
                  onChange={(e) => setStudyContext(e.target.value)}
                />
                <p className="mt-2 text-xs text-gray-500">This context helps the AI agent better understand your research goals and apply appropriate analysis.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="px-8 py-6 bg-gray-50 border-t border-gray-200 flex justify-end space-x-4">
              <button
                onClick={() => navigate(`/projects/${projectId}`)}
                className="px-6 py-2.5 rounded-lg font-medium border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRunAnalysis}
                disabled={isProcessing}
                className="bg-primary text-white px-8 py-2.5 rounded-lg font-semibold hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 shadow-sm"
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>Run Analysis</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default StudyUploadPage

