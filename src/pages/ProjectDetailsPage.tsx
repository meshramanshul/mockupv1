import { useParams, useNavigate } from 'react-router-dom'
import { BadgeV2, ButtonV2, Icon, TextV2, Flex } from '@stagwell-marketing-cloud/smc-components'
import { useApp } from '../context/AppContext'

const ProjectDetailsPage = () => {
  const { projectId } = useParams<{ projectId: string }>()
  const navigate = useNavigate()
  const { projects, projectStudies } = useApp()

  const project = projects.find(p => p.id === projectId)
  const studies = projectId ? projectStudies[projectId] ?? [] : []

  if (!project) {
    return (
      <Flex direction="column" style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
        <Flex direction="column" flex="1" align="center" justify="center" style={{ color: "#4b5563" }}>
          <TextV2 variant="body2">Project not found.</TextV2>
        </Flex>
      </Flex>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date)
  }


  return (
    <Flex direction="column" style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <Flex direction="column" flex="1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <Flex direction="column" gap="x6">
            {/* Back Button */}
            <ButtonV2
              variant="tertiary"
              size="small"
              onClick={() => navigate('/projects')}
              startIcon="chevron_left"
              style={{ alignSelf: "flex-start" }}
            >
              Back to Projects
            </ButtonV2>

            {/* Project Header */}
            <Flex direction="row" align="flex-start" justify="space-between" gap="x4" style={{ flexWrap: "wrap" }}>
              <Flex direction="column" gap="x3" flex="1" style={{ minWidth: "300px" }}>
                <TextV2 variant="display3" style={{ fontWeight: 700 }}>{project.name}</TextV2>
                <TextV2 variant="body2" style={{ color: "#4b5563" }}>{project.description}</TextV2>
              </Flex>
              <ButtonV2
                variant="primary"
                size="medium"
                onClick={() => navigate(`/projects/${project.id}/studies/new`)}
                startIcon="add"
              >
                New Study
              </ButtonV2>
            </Flex>

            {/* Studies Section */}
            <Flex direction="column" gap="x4">
              <Flex direction="row" justify="space-between" align="center">
                <TextV2 variant="heading2" style={{ fontWeight: 600 }}>Studies</TextV2>
                <TextV2 variant="body3" style={{ color: "#6b7280" }}>{studies.length} total</TextV2>
              </Flex>

              {studies.length === 0 ? (
                <Flex 
                  direction="column" 
                  align="center" 
                  justify="center" 
                  gap="x4"
                  style={{ 
                    backgroundColor: "white", 
                    borderRadius: "12px", 
                    padding: "64px 32px",
                    minHeight: "400px",
                    background: "linear-gradient(to bottom, #f8fafc 0%, #ffffff 100%)",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <Flex
                    align="center"
                    justify="center"
                    style={{
                      width: "96px",
                      height: "96px",
                      borderRadius: "50%",
                      backgroundColor: "#f1f5f9",
                      border: "2px solid #e2e8f0",
                      marginBottom: "8px",
                    }}
                  >
                    <Icon 
                      name="description" 
                      style={{ 
                        fontSize: "48px", 
                        color: "#64748b",
                      }} 
                    />
                  </Flex>
                  <Flex direction="column" align="center" gap="x2" style={{ maxWidth: "400px" }}>
                    <TextV2 
                      variant="heading3" 
                      style={{ 
                        color: "#334155",
                        fontWeight: 600,
                        fontSize: "20px",
                        textAlign: "center",
                      }}
                    >
                      No studies yet
                    </TextV2>
                    <TextV2 
                      variant="body2" 
                      style={{ 
                        color: "#94a3b8",
                        textAlign: "center",
                        lineHeight: "1.6",
                      }}
                    >
                      Create your first study to start analyzing customer feedback and insights
                    </TextV2>
                  </Flex>
                  <ButtonV2
                    variant="primary"
                    size="medium"
                    onClick={() => navigate(`/projects/${project.id}/studies/new`)}
                    startIcon="add"
                    style={{
                      marginTop: "8px",
                    }}
                  >
                    Create Your First Study
                  </ButtonV2>
                </Flex>
              ) : (
                <Flex direction="column" gap="x3">
                  {studies.map((study) => (
                    <div
                      key={study.id}
                      onClick={() => navigate(`/projects/${project.id}/studies/${study.id}`)}
                      style={{ 
                        backgroundColor: "white", 
                        borderRadius: "12px",
                        border: "1px solid #e5e7eb",
                        padding: "20px 24px",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "#3b82f6"
                        e.currentTarget.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#e5e7eb"
                        e.currentTarget.style.boxShadow = "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
                      }}
                    >
                      <Flex direction="row" align="flex-start" justify="space-between" gap="x4">
                        <Flex direction="column" gap="x2" flex="1" style={{ minWidth: 0 }}>
                          <Flex direction="row" align="center" gap="x3" style={{ flexWrap: "wrap" }}>
                            <TextV2 variant="heading3" style={{ fontWeight: 600 }}>
                              {study.name}
                            </TextV2>
                            <BadgeV2
                              label={study.type === 'quantitative' ? 'Quantitative' : 'Qualitative'}
                              status={study.type === 'quantitative' ? 'info' : 'success'}
                            />
                          </Flex>
                          <TextV2 variant="body3" style={{ color: "#64748b" }}>
                            {study.description}
                          </TextV2>
                        </Flex>
                        <Flex direction="row" align="center" gap="x2" style={{ flexShrink: 0, color: "#6b7280" }}>
                          <Icon name="event" style={{ fontSize: "18px" }} />
                          <TextV2 variant="body3" style={{ fontWeight: 500, whiteSpace: "nowrap" }}>
                            {formatDate(study.updatedAt)}
                          </TextV2>
                        </Flex>
                      </Flex>
                    </div>
                  ))}
                </Flex>
              )}
            </Flex>
          </Flex>
        </div>
      </Flex>
    </Flex>
  )
}

export default ProjectDetailsPage

