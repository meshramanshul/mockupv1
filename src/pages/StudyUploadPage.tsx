import { useState, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { 
  FileZoneV2, 
  InputV2, 
  TextareaV2, 
  ButtonV2, 
  Icon,
  TextV2,
  Flex
} from '@stagwell-marketing-cloud/smc-components'
// IFile type is used internally by FileZoneV2, we'll use File[] for state
type IFile = {
  id: string
  file: File
  status: 'default' | 'error' | 'success'
  message?: string
}
import { useApp } from '../context/AppContext'

type Step = 1 | 2 | 3

const StudyUploadPage = () => {
  const navigate = useNavigate()
  const { projectId } = useParams<{ projectId: string }>()
  const { createStudy } = useApp()
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [studyName, setStudyName] = useState<string>('')
  const [studyDescription, setStudyDescription] = useState<string>('')
  const [surveyFiles, setSurveyFiles] = useState<IFile[]>([])
  const [codeframeFiles, setCodeframeFiles] = useState<IFile[]>([])
  const [studyContext, setStudyContext] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [errors, setErrors] = useState<{
    studyName?: string
    studyDescription?: string
    surveyFile?: string
    codeframeFile?: string
  }>({})

  const handleStudyNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStudyName(e.target.value)
    if (errors.studyName) {
      setErrors(prev => ({ ...prev, studyName: undefined }))
    }
  }

  const handleStudyDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setStudyDescription(e.target.value)
    if (errors.studyDescription) {
      setErrors(prev => ({ ...prev, studyDescription: undefined }))
    }
  }

  const handleStudyContextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setStudyContext(e.target.value)
  }

  const handleSurveyFilesChange = useCallback((files: IFile[]) => {
    // FileZoneV2 handles validation, but we can add custom validation here
    const invalidFiles = files.filter(f => {
      const name = f.file.name.toLowerCase()
      return !name.endsWith('.csv') && !name.endsWith('.xlsx') && !name.endsWith('.xls')
    })
    
    if (invalidFiles.length > 0) {
      setErrors(prev => ({ ...prev, surveyFile: 'Please upload a CSV or Excel file' }))
    } else {
      setSurveyFiles(files)
      if (errors.surveyFile) {
        setErrors(prev => ({ ...prev, surveyFile: undefined }))
      }
    }
  }, [errors.surveyFile])

  const handleCodeframeFilesChange = useCallback((files: IFile[]) => {
    // FileZoneV2 handles validation, but we can add custom validation here
    const invalidFiles = files.filter(f => {
      const name = f.file.name.toLowerCase()
      return !name.endsWith('.csv') && !name.endsWith('.xlsx') && !name.endsWith('.xls')
    })
    
    if (invalidFiles.length > 0) {
      setErrors(prev => ({ ...prev, codeframeFile: 'Please upload a CSV or Excel file' }))
    } else {
      setCodeframeFiles(files)
      if (errors.codeframeFile) {
        setErrors(prev => ({ ...prev, codeframeFile: undefined }))
      }
    }
  }, [errors.codeframeFile])

  const validateStep = (step: Step): boolean => {
    const newErrors: typeof errors = {}

    if (step === 1) {
      if (!studyName.trim()) {
        newErrors.studyName = 'Study name is required'
      }
      if (!studyDescription.trim()) {
        newErrors.studyDescription = 'Study description is required'
      }
    } else if (step === 2) {
      if (surveyFiles.length === 0) {
        newErrors.surveyFile = 'Survey data file is required'
      }
    }

    setErrors(newErrors)
    return Object.values(newErrors).every(value => value === undefined)
  }

  const validateForm = (): boolean => {
    return validateStep(1) && validateStep(2)
  }

  const handleNext = () => {
    if (currentStep === 1) {
      if (validateStep(1)) {
        setCurrentStep(2)
      }
    } else if (currentStep === 2) {
      if (validateStep(2)) {
        setCurrentStep(3)
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step)
    }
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
      navigate(`/projects/${projectId}/studies/${newStudy.id}/codeframe-review`)
    }, 2000)
  }

  // File removal is handled by FileZoneV2 component

  const steps = [
    { number: 1, title: 'Study Details', icon: 'description' },
    { number: 2, title: 'Upload Files', icon: 'cloud_upload' },
    { number: 3, title: 'Context', icon: 'info' },
  ]

  return (
    <Flex direction="column" style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <Flex direction="column" flex="1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <Flex direction="column" gap="x6">
            {/* Header */}
            <Flex direction="column" gap="x2">
              <TextV2 variant="display3" style={{ fontWeight: 700 }}>Create Quant Study</TextV2>
              <TextV2 variant="body2" style={{ color: "#4b5563" }}>Set up your quantitative study in a few simple steps.</TextV2>
            </Flex>

            {/* Stepper */}
            <div style={{ 
              backgroundColor: "white", 
              borderRadius: "12px", 
              padding: "24px",
              boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
              border: "1px solid #e5e7eb"
            }}>
              <Flex direction="row" align="center" justify="space-between" gap="x4" style={{ flexWrap: "wrap" }}>
                {steps.map((step, index) => {
                  const isActive = currentStep === step.number
                  const isCompleted = currentStep > step.number
                  const isLast = index === steps.length - 1

                  return (
                    <Flex key={step.number} direction="row" align="center" gap="x3" flex="1" style={{ minWidth: "200px" }}>
                      <Flex
                        direction="row"
                        align="center"
                        justify="center"
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "50%",
                          backgroundColor: isCompleted ? "#3b82f6" : isActive ? "#3b82f6" : "#e5e7eb",
                          color: isActive || isCompleted ? "white" : "#6b7280",
                          fontWeight: 600,
                          fontSize: "16px",
                          flexShrink: 0,
                          transition: "all 0.2s ease"
                        }}
                      >
                        {isCompleted ? (
                          <Icon name="check1" style={{ fontSize: "20px" }} />
                        ) : (
                          <TextV2 variant="body2" style={{ fontWeight: 600 }}>{step.number}</TextV2>
                        )}
                      </Flex>
                      <Flex direction="column" gap="x1" flex="1" style={{ minWidth: 0 }}>
                        <TextV2 
                          variant="label2" 
                          style={{ 
                            fontWeight: isActive ? 600 : 500,
                            color: isActive ? "#1f2937" : "#6b7280"
                          }}
                        >
                          {step.title}
                        </TextV2>
                      </Flex>
                      {!isLast && (
                        <div style={{
                          flex: "1",
                          height: "2px",
                          backgroundColor: isCompleted ? "#3b82f6" : "#e5e7eb",
                          minWidth: "40px",
                          transition: "all 0.2s ease"
                        }} />
                      )}
                    </Flex>
                  )
                })}
              </Flex>
            </div>

            {/* Step Content */}
            <div style={{ 
              backgroundColor: "white", 
              borderRadius: "12px", 
              padding: "32px",
              boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
              border: "1px solid #e5e7eb",
              minHeight: "400px"
            }}>
              {/* Step 1: Study Details */}
              {currentStep === 1 && (
                <Flex direction="column" gap="x6">
                  <Flex direction="column" gap="x2">
                    <TextV2 variant="heading2" style={{ fontWeight: 600 }}>Study Information</TextV2>
                    <TextV2 variant="body3" style={{ color: "#6b7280" }}>
                      Provide basic information about your quantitative study.
                    </TextV2>
                  </Flex>
                  <Flex direction="column" gap="x4">
                    <InputV2
                      id="study-name"
                      name="study-name"
                      title="Quant Study Name"
                      required
                      value={studyName}
                      onChange={handleStudyNameChange}
                      placeholder="e.g., Customer Journey Quant Study"
                      errorMessage={errors.studyName}
                    />
                    <TextareaV2
                      id="study-description"
                      name="study-description"
                      title="Study Description"
                      required
                      rows={4}
                      value={studyDescription}
                      onChange={handleStudyDescriptionChange}
                      placeholder="Describe the study objectives and scope."
                      errorMessage={errors.studyDescription}
                    />
                  </Flex>
                </Flex>
              )}

              {/* Step 2: Upload Files */}
              {currentStep === 2 && (
                <Flex direction="column" gap="x6">
                  <Flex direction="column" gap="x2">
                    <TextV2 variant="heading2" style={{ fontWeight: 600 }}>Upload Files</TextV2>
                    <TextV2 variant="body3" style={{ color: "#6b7280" }}>
                      Upload your survey data and codeframe files.
                    </TextV2>
                  </Flex>
                  <Flex direction="column" gap="x4">
                    <FileZoneV2
                      id="survey-file"
                      name="survey-file"
                      title="Upload Survey Data (CSV/Excel)"
                      required
                      accept={{
                        'application/vnd.ms-excel': ['.xls'],
                        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
                        'text/csv': ['.csv']
                      }}
                      value={surveyFiles}
                      onChange={handleSurveyFilesChange}
                      errorMessage={errors.surveyFile}
                      maxFiles={1}
                      size="large"
                    />
                    <FileZoneV2
                      id="codeframe-file"
                      name="codeframe-file"
                      title="Upload Codeframe (CSV/Excel) - Optional"
                      accept={{
                        'application/vnd.ms-excel': ['.xls'],
                        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
                        'text/csv': ['.csv']
                      }}
                      value={codeframeFiles}
                      onChange={handleCodeframeFilesChange}
                      errorMessage={errors.codeframeFile}
                      maxFiles={1}
                      size="large"
                    />
                  </Flex>
                </Flex>
              )}

              {/* Step 3: Context */}
              {currentStep === 3 && (
                <Flex direction="column" gap="x6">
                  <Flex direction="column" gap="x2">
                    <TextV2 variant="heading2" style={{ fontWeight: 600 }}>Additional Context</TextV2>
                    <TextV2 variant="body3" style={{ color: "#6b7280" }}>
                      Provide additional context to help the AI agent better understand your research goals.
                    </TextV2>
                  </Flex>
                  <TextareaV2
                    id="study-context"
                    name="study-context"
                    title="Quant Study Context (Optional)"
                    info={{ description: 'This context helps the AI agent better understand your research goals and apply appropriate analysis.' }}
                    rows={8}
                    value={studyContext}
                    onChange={handleStudyContextChange}
                    placeholder="e.g., Research objectives, brand guidelines, specific focus areas, target audience demographics, key questions to explore..."
                  />
                </Flex>
              )}
            </div>

            {/* Navigation Buttons */}
            <Flex direction="row" justify="space-between" align="center" gap="x3">
              <ButtonV2
                variant="tertiary"
                size="medium"
                onClick={() => navigate(`/projects/${projectId}`)}
              >
                Cancel
              </ButtonV2>
              <Flex direction="row" gap="x3">
                {currentStep > 1 && (
                  <ButtonV2
                    variant="secondary"
                    size="medium"
                    onClick={handleBack}
                    startIcon="chevron_left"
                  >
                    Back
                  </ButtonV2>
                )}
                {currentStep < 3 ? (
                  <ButtonV2
                    variant="primary"
                    size="medium"
                    onClick={handleNext}
                    endIcon="chevron_right"
                  >
                    Next
                  </ButtonV2>
                ) : (
                  <ButtonV2
                    variant="primary"
                    size="medium"
                    onClick={handleRunAnalysis}
                    disabled={isProcessing}
                    isLoading={isProcessing}
                    startIcon="flash_on"
                  >
                    {isProcessing ? 'Processing...' : 'Continue to analysis'}
                  </ButtonV2>
                )}
              </Flex>
            </Flex>
          </Flex>
        </div>
      </Flex>
    </Flex>
  )
}

export default StudyUploadPage

