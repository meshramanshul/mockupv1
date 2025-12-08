import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { TabsV2, ButtonV2, TextV2, TextareaV2, Flex, SelectV2 } from '@stagwell-marketing-cloud/smc-components'
import { useApp } from '../context/AppContext'
import type { ResearchContext, ViewType } from '../types'
import ThemeBarChart from '../components/ThemeBarChart'
import SessionCard from '../components/SessionCard'
import QuestionTable from '../components/QuestionTable'
import UserTable from '../components/UserTable'
import ThemeCards from '../components/ThemeCards'

const DashboardPage = () => {
  const { projectId, studyId } = useParams<{ projectId?: string; studyId?: string }>()
  const navigate = useNavigate()
  const {
    researchContext,
    themeData,
    questions,
    users,
    sessions,
    totalResponses,
    totalSessions,
    currentView,
    setCurrentView,
    activeTab,
    setActiveTab,
    activeDataTab,
    setActiveDataTab,
    updateResearchContext,
  } = useApp()

  const [isEditingContext, setIsEditingContext] = useState<boolean>(false)
  const [editedContext, setEditedContext] = useState<ResearchContext>(researchContext)

  const handleEditContext = () => {
    setIsEditingContext(true)
    setEditedContext(researchContext)
  }

  const handleSaveContext = () => {
    updateResearchContext(editedContext)
    setIsEditingContext(false)
  }

  const handleCancelEdit = () => {
    setEditedContext(researchContext)
    setIsEditingContext(false)
  }

  const handleObjectivesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedContext({ ...editedContext, objectives: e.target.value })
  }

  const handleBrandLexiconChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedContext({ ...editedContext, brandLexicon: e.target.value })
  }

  const handleHypothesesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedContext({ ...editedContext, hypotheses: e.target.value })
  }


  return (
    <Flex direction="column" style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <Flex direction="column" flex="1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Study Header */}
          <div className="mb-6">
            <TextV2 variant="display3" style={{ fontWeight: 700, marginBottom: "16px" }}>Study Name</TextV2>
            <div className="flex items-center space-x-4">
              <TabsV2
                variant="pill"
                size="medium"
                tabs={[
                  { key: 'quant-oe', text: 'Quant OEs' },
                  { key: 'qual-idi', text: 'Qual IDIs/FGs' },
                ]}
                selectedTabKey={activeTab}
                onChange={(key) => setActiveTab(key as 'quant-oe' | 'qual-idi')}
              />
              <div className="ml-auto">
                <ButtonV2 
                  variant="primary" 
                  size="medium" 
                  startIcon="auto_awesome"
                  onClick={() => {
                    if (projectId && studyId) {
                      navigate(`/projects/${projectId}/studies/${studyId}/codeframe-review`)
                    }
                  }}
                >
                  Inductive themes
                </ButtonV2>
              </div>
            </div>
          </div>

          {/* Research Context Section */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <Flex direction="row" justify="space-between" align="center" style={{ marginBottom: "16px" }}>
              <TextV2 variant="heading2" style={{ fontWeight: 600 }}>Research Context</TextV2>
              {!isEditingContext && (
                <ButtonV2
                  variant="tertiary"
                  size="small"
                  onClick={handleEditContext}
                  startIcon="edit"
                >
                  Edit context
                </ButtonV2>
              )}
            </Flex>
            {isEditingContext ? (
              <Flex direction="column" gap="x4">
                <TextareaV2
                  id="objectives"
                  name="objectives"
                  title="Objectives"
                  value={editedContext.objectives}
                  onChange={handleObjectivesChange}
                  rows={2}
                />
                <TextareaV2
                  id="brand-lexicon"
                  name="brand-lexicon"
                  title="Brand lexicon"
                  value={editedContext.brandLexicon}
                  onChange={handleBrandLexiconChange}
                  rows={2}
                />
                <TextareaV2
                  id="hypotheses"
                  name="hypotheses"
                  title="Hypotheses"
                  value={editedContext.hypotheses}
                  onChange={handleHypothesesChange}
                  rows={2}
                />
                <Flex direction="row" gap="x2">
                  <ButtonV2
                    variant="primary"
                    size="small"
                    onClick={handleSaveContext}
                  >
                    Save
                  </ButtonV2>
                  <ButtonV2
                    variant="tertiary"
                    size="small"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </ButtonV2>
                </Flex>
              </Flex>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <TextV2 variant="label2" style={{ fontWeight: 600, marginBottom: "8px", color: "#374151" }}>Objectives</TextV2>
                  <TextV2 variant="body3" style={{ color: "#4b5563" }}>{researchContext.objectives}</TextV2>
                </div>
                <div>
                  <TextV2 variant="label2" style={{ fontWeight: 600, marginBottom: "8px", color: "#374151" }}>Brand lexicon</TextV2>
                  <TextV2 variant="body3" style={{ color: "#4b5563" }}>{researchContext.brandLexicon}</TextV2>
                </div>
                <div>
                  <TextV2 variant="label2" style={{ fontWeight: 600, marginBottom: "8px", color: "#374151" }}>Hypotheses</TextV2>
                  <TextV2 variant="body3" style={{ color: "#4b5563" }}>{researchContext.hypotheses}</TextV2>
                </div>
              </div>
            )}
          </div>

          {/* Quant OEs Tab */}
          {activeTab === 'quant-oe' && (
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <Flex direction="row" justify="space-between" align="center" style={{ marginBottom: "16px" }}>
                <Flex direction="row" gap="x4">
                  <ButtonV2
                    variant="tertiary"
                    size="small"
                    onClick={() => setActiveTab('quant-oe')}
                    aria-label="Quant OEs tab"
                    aria-pressed={true}
                    style={{ borderBottom: "2px solid var(--color-primary)" }}
                  >
                    Quant OEs
                  </ButtonV2>
                  <ButtonV2
                    variant="tertiary"
                    size="small"
                    onClick={() => setActiveTab('qual-idi')}
                    aria-label="Qual IDIs/FGs tab"
                    aria-pressed={false}
                  >
                    Qual IDIs/FGs
                  </ButtonV2>
                </Flex>
                <TextV2 variant="body3" style={{ color: "#4b5563" }}>{totalResponses.toLocaleString()} responses</TextV2>
              </Flex>
              <ThemeBarChart data={themeData.slice(0, 5)} />
              <Flex justify="center" style={{ marginTop: "24px" }}>
                <ButtonV2 variant="tertiary" size="small" aria-label="View all themes">
                  View All
                </ButtonV2>
              </Flex>
            </div>
          )}

          {/* Qual IDIs/FGs Tab */}
          {activeTab === 'qual-idi' && (
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <Flex direction="row" justify="space-between" align="center" style={{ marginBottom: "16px" }}>
                <Flex direction="row" gap="x4">
                  <ButtonV2
                    variant="tertiary"
                    size="small"
                    onClick={() => setActiveTab('quant-oe')}
                    aria-label="Quant OEs tab"
                    aria-pressed={false}
                  >
                    Quant OEs
                  </ButtonV2>
                  <ButtonV2
                    variant="tertiary"
                    size="small"
                    onClick={() => setActiveTab('qual-idi')}
                    aria-label="Qual IDIs/FGs tab"
                    aria-pressed={true}
                    style={{ borderBottom: "2px solid var(--color-primary)" }}
                  >
                    Qual IDIs/FGs
                  </ButtonV2>
                </Flex>
                <TextV2 variant="body3" style={{ color: "#4b5563" }}>{totalSessions} sessions</TextV2>
              </Flex>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sessions.slice(0, 9).map((session) => (
                  <SessionCard key={session.id} session={session} />
                ))}
              </div>
              <Flex justify="center" style={{ marginTop: "24px" }}>
                <ButtonV2 variant="tertiary" size="small" aria-label="View all sessions">
                  View All
                </ButtonV2>
              </Flex>
            </div>
          )}

          {/* Questions/Users/Themes Section */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <Flex direction="row" justify="space-between" align="center" style={{ marginBottom: "24px" }}>
              <Flex direction="row" gap="x6">
                <ButtonV2
                  variant="tertiary"
                  size="small"
                  onClick={() => setActiveDataTab('questions')}
                  aria-label="Questions tab"
                  aria-pressed={activeDataTab === 'questions'}
                  style={{ 
                    borderBottom: activeDataTab === 'questions' ? "2px solid var(--color-primary)" : "none",
                    color: activeDataTab === 'questions' ? "var(--color-primary)" : "#4b5563"
                  }}
                >
                  Questions
                </ButtonV2>
                <ButtonV2
                  variant="tertiary"
                  size="small"
                  onClick={() => setActiveDataTab('users')}
                  aria-label="Users tab"
                  aria-pressed={activeDataTab === 'users'}
                  style={{ 
                    borderBottom: activeDataTab === 'users' ? "2px solid var(--color-primary)" : "none",
                    color: activeDataTab === 'users' ? "var(--color-primary)" : "#4b5563"
                  }}
                >
                  Users
                </ButtonV2>
                <ButtonV2
                  variant="tertiary"
                  size="small"
                  onClick={() => setActiveDataTab('themes')}
                  aria-label="Themes tab"
                  aria-pressed={activeDataTab === 'themes'}
                  style={{ 
                    borderBottom: activeDataTab === 'themes' ? "2px solid var(--color-primary)" : "none",
                    color: activeDataTab === 'themes' ? "var(--color-primary)" : "#4b5563"
                  }}
                >
                  Themes
                </ButtonV2>
              </Flex>
              <SelectV2<{ value: string; label: string }>
                value={{ value: currentView, label: currentView === 'aggregated' ? 'Aggregated' : currentView === 'user-centric' ? 'User-centric' : 'Theme-based' }}
                onChange={(option) => {
                  const selected = Array.isArray(option) ? option[0] : option
                  if (selected) {
                    setCurrentView(selected.value as ViewType)
                  }
                }}
                options={[
                  { value: 'aggregated', label: 'Aggregated' },
                  { value: 'user-centric', label: 'User-centric' },
                  { value: 'theme-based', label: 'Theme-based' },
                ]}
                placeholder="Select view"
                size="small"
                aria-label="Select view type"
              />
            </Flex>

            {/* Questions View */}
            {activeDataTab === 'questions' && (
              <>
                {currentView === 'aggregated' ? (
                  <>
                    <QuestionTable questions={questions} />
                    <div className="text-center mt-6">
                      <button className="text-primary hover:text-primary-dark font-medium">
                        View All
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    Switch to "Aggregated" view to see questions
                  </div>
                )}
              </>
            )}

            {/* Users View */}
            {activeDataTab === 'users' && (
              <>
                {currentView === 'user-centric' ? (
                  <>
                    <UserTable users={users} />
                    <Flex justify="center" style={{ marginTop: "24px" }}>
                      <ButtonV2 variant="tertiary" size="small" aria-label="View all users">
                        View All
                      </ButtonV2>
                    </Flex>
                  </>
                ) : (
                  <Flex direction="column" align="center" justify="center" style={{ padding: "48px 0", color: "#6b7280" }}>
                    <TextV2 variant="body2">Switch to "User-centric" view to see users</TextV2>
                  </Flex>
                )}
              </>
            )}

            {/* Themes View */}
            {activeDataTab === 'themes' && (
              <>
                {currentView === 'theme-based' ? (
                  <>
                    <ThemeCards themes={themeData} />
                    <Flex justify="center" style={{ marginTop: "24px" }}>
                      <ButtonV2 variant="tertiary" size="small" aria-label="View all themes">
                        View All
                      </ButtonV2>
                    </Flex>
                  </>
                ) : (
                  <Flex direction="column" align="center" justify="center" style={{ padding: "48px 0", color: "#6b7280" }}>
                    <TextV2 variant="body2">Switch to "Theme-based" view to see themes</TextV2>
                  </Flex>
                )}
              </>
            )}
          </div>
        </div>
      </Flex>
    </Flex>
  )
}

export default DashboardPage

