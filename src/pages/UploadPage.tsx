import { useState, ChangeEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useApp } from '../context/AppContext'

const UploadPage = () => {
  const navigate = useNavigate()
  const { createProject } = useApp()
  const [projectName, setProjectName] = useState<string>('')
  const [projectDescription, setProjectDescription] = useState<string>('')
  const [errors, setErrors] = useState<{
    projectName?: string
    projectDescription?: string
  }>({})

  const handleProjectNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setProjectName(e.target.value)
    if (errors.projectName) {
      setErrors(prev => ({ ...prev, projectName: undefined }))
    }
  }

  const handleProjectDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setProjectDescription(e.target.value)
    if (errors.projectDescription) {
      setErrors(prev => ({ ...prev, projectDescription: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {}

    if (!projectName.trim()) {
      newErrors.projectName = 'Project name is required'
    }

    if (!projectDescription.trim()) {
      newErrors.projectDescription = 'Project description is required'
    }

    setErrors(newErrors)
    return Object.values(newErrors).every(value => value === undefined)
  }

  const handleCreateProject = () => {
    if (!validateForm()) {
      return
    }

    const newProject = createProject(projectName.trim(), projectDescription.trim())
    navigate(`/projects/${newProject.id}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Project</h1>
            <p className="text-gray-600">Set up your research project and attach the relevant study inputs.</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-8 space-y-6">
              {/* Project Name */}
              <div>
                <label htmlFor="project-name" className="block text-sm font-semibold text-gray-900 mb-2">
                  Project Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="project-name"
                  name="project-name"
                  value={projectName}
                  onChange={handleProjectNameChange}
                  placeholder="e.g., Q1 2025 Retention Strategy"
                  className={`mt-1 block w-full rounded-lg border ${
                    errors.projectName ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                  } shadow-sm sm:text-sm px-4 py-3 transition-colors`}
                />
                {errors.projectName && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.projectName}
                  </p>
                )}
              </div>

              {/* Project Description */}
              <div>
                <label htmlFor="project-description" className="block text-sm font-semibold text-gray-900 mb-2">
                  Project Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="project-description"
                  name="project-description"
                  rows={3}
                  value={projectDescription}
                  onChange={handleProjectDescriptionChange}
                  placeholder="Describe the client objective, target audience, and desired outcomes."
                  className={`mt-1 block w-full rounded-lg border ${
                    errors.projectDescription ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-primary focus:border-primary'
                  } shadow-sm sm:text-sm px-4 py-3 transition-colors resize-none`}
                />
                {errors.projectDescription && (
                  <p className="mt-2 text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.projectDescription}
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="px-8 py-6 bg-gray-50 border-t border-gray-200 flex justify-end space-x-4">
              <button
                onClick={() => navigate('/projects')}
                className="px-6 py-2.5 rounded-lg font-medium border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateProject}
                className="bg-primary text-white px-8 py-2.5 rounded-lg font-semibold hover:bg-primary-dark transition-colors flex items-center space-x-2 shadow-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Create Project</span>
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default UploadPage
