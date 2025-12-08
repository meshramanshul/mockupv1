import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { TextV2, ButtonV2, Icon, Flex, BadgeV2 } from '@stagwell-marketing-cloud/smc-components'

const StudyTypeSelectionPage = () => {
  const navigate = useNavigate()
  const { projectId } = useParams<{ projectId: string }>()
  const [selectedStudyType, setSelectedStudyType] = useState<'quant' | 'qual' | null>(null)

  const handleStudyTypeChange = (type: 'quant' | 'qual') => {
    setSelectedStudyType(type)
    if (type === 'qual') {
      return
    }
    // Navigate to study upload page
    navigate(`/projects/${projectId}/studies/new/upload`)
  }

  return (
    <Flex direction="column" style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <Flex direction="column" flex="1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <Flex direction="column" gap="x6">
            {/* Header */}
            <Flex direction="column" gap="x2">
              <TextV2 variant="display3" style={{ fontWeight: 700 }}>Create New Study</TextV2>
              <TextV2 variant="body2" style={{ color: "#4b5563" }}>Select the type of study you want to create.</TextV2>
            </Flex>

            {/* Study Type Selection Card */}
            <div style={{ 
              backgroundColor: "white", 
              borderRadius: "12px", 
              boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
              border: "1px solid #e5e7eb",
              overflow: "hidden"
            }}>
              <Flex direction="column" gap="x4" style={{ padding: "32px" }}>
                <TextV2 variant="heading2" style={{ fontWeight: 600 }}>Study Type</TextV2>
                
                <Flex direction="row" gap="x4" style={{ flexWrap: "wrap" }}>
                  {/* Quant Study Option */}
                  <div
                    onClick={() => handleStudyTypeChange('quant')}
                    style={{
                      flex: "1",
                      minWidth: "280px",
                      border: selectedStudyType === 'quant' ? "2px solid #3b82f6" : "1px solid #e5e7eb",
                      borderRadius: "12px",
                      padding: "24px",
                      cursor: "pointer",
                      backgroundColor: selectedStudyType === 'quant' ? "#eff6ff" : "white",
                      transition: "all 0.2s ease",
                      boxShadow: selectedStudyType === 'quant' ? "0 4px 6px -1px rgba(0, 0, 0, 0.1)" : "none"
                    }}
                    onMouseEnter={(e) => {
                      if (selectedStudyType !== 'quant') {
                        e.currentTarget.style.borderColor = "#3b82f6"
                        e.currentTarget.style.boxShadow = "0 1px 3px 0 rgba(0, 0, 0, 0.1)"
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedStudyType !== 'quant') {
                        e.currentTarget.style.borderColor = "#e5e7eb"
                        e.currentTarget.style.boxShadow = "none"
                      }
                    }}
                  >
                    <Flex direction="row" justify="space-between" align="flex-start" gap="x3">
                      <Flex direction="column" gap="x2" flex="1">
                        <TextV2 variant="heading3" style={{ fontWeight: 600 }}>Quant Study</TextV2>
                        <TextV2 variant="body3" style={{ color: "#64748b" }}>
                          Upload survey datasets and codeframes.
                        </TextV2>
                      </Flex>
                      <BadgeV2 label="Available" status="info" />
                    </Flex>
                  </div>

                  {/* Qual Study Option */}
                  <div
                    onClick={() => handleStudyTypeChange('qual')}
                    style={{
                      flex: "1",
                      minWidth: "280px",
                      border: selectedStudyType === 'qual' ? "2px solid #9ca3af" : "1px solid #e5e7eb",
                      borderRadius: "12px",
                      padding: "24px",
                      cursor: selectedStudyType === 'qual' ? "pointer" : "not-allowed",
                      backgroundColor: selectedStudyType === 'qual' ? "#f9fafb" : "white",
                      opacity: selectedStudyType === 'qual' ? 1 : 0.7,
                      transition: "all 0.2s ease"
                    }}
                  >
                    <Flex direction="row" justify="space-between" align="flex-start" gap="x3">
                      <Flex direction="column" gap="x2" flex="1">
                        <TextV2 variant="heading3" style={{ fontWeight: 600 }}>Qual Study</TextV2>
                        <TextV2 variant="body3" style={{ color: "#64748b" }}>
                          IDI / FG uploads and transcripts (coming soon).
                        </TextV2>
                      </Flex>
                      <BadgeV2 label="WIP" status="neutral" />
                    </Flex>
                  </div>
                </Flex>

                {/* Qual Study Warning */}
                {selectedStudyType === 'qual' && (
                  <Flex 
                    direction="row" 
                    align="center" 
                    gap="x3"
                    style={{ 
                      borderRadius: "8px", 
                      border: "1px dashed #d1d5db", 
                      backgroundColor: "#f9fafb", 
                      padding: "16px",
                      marginTop: "8px"
                    }}
                  >
                    <Icon name="info" style={{ fontSize: "20px", color: "#6b7280", flexShrink: 0 }} />
                    <TextV2 variant="body3" style={{ color: "#6b7280" }}>
                      Qualitative study uploads are currently in development. Check back soon or proceed with a Quant study.
                    </TextV2>
                  </Flex>
                )}
              </Flex>

              {/* Action Buttons */}
              <Flex 
                direction="row" 
                justify="flex-end" 
                gap="x3"
                style={{ 
                  padding: "24px 32px", 
                  backgroundColor: "#f9fafb", 
                  borderTop: "1px solid #e5e7eb"
                }}
              >
                <ButtonV2
                  variant="secondary"
                  size="medium"
                  onClick={() => navigate(`/projects/${projectId}`)}
                >
                  Cancel
                </ButtonV2>
              </Flex>
            </div>
          </Flex>
        </div>
      </Flex>
    </Flex>
  )
}

export default StudyTypeSelectionPage

