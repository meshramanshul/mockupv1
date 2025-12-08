import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { InputV2, TextareaV2, ButtonV2, Icon, TextV2, Flex } from '@stagwell-marketing-cloud/smc-components'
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

  const handleProjectNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProjectName(e.target.value)
    if (errors.projectName) {
      setErrors(prev => ({ ...prev, projectName: undefined }))
    }
  }

  const handleProjectDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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
    <Flex direction="column" style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <Flex direction="column" flex="1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <TextV2 variant="display3" style={{ fontWeight: 700, marginBottom: "8px" }}>Create New Project</TextV2>
            <TextV2 variant="body2" style={{ color: "#4b5563" }}>Set up your research project and attach the relevant study inputs.</TextV2>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-8 space-y-6">
              {/* Project Name */}
              <div>
                <InputV2
                  id="project-name"
                  name="project-name"
                  title="Project Name"
                  required
                  value={projectName}
                  onChange={handleProjectNameChange}
                  placeholder="e.g., Q1 2025 Retention Strategy"
                  errorMessage={errors.projectName}
                />
              </div>

              {/* Project Description */}
              <div>
                <TextareaV2
                  id="project-description"
                  name="project-description"
                  title="Project Description"
                  required
                  rows={3}
                  value={projectDescription}
                  onChange={handleProjectDescriptionChange}
                  placeholder="Describe the client objective, target audience, and desired outcomes."
                  errorMessage={errors.projectDescription}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="px-8 py-6 bg-gray-50 border-t border-gray-200 flex justify-end gap-4">
              <ButtonV2
                variant="secondary"
                size="medium"
                onClick={() => navigate('/projects')}
              >
                Cancel
              </ButtonV2>
              <ButtonV2
                variant="primary"
                size="medium"
                onClick={handleCreateProject}
              >
                <Icon name="add" />
                Create Project
              </ButtonV2>
            </div>
          </div>
        </div>
      </Flex>
    </Flex>
  )
}

export default UploadPage

