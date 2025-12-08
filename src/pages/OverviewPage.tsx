import { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { SelectV2, TableV2, TableV2Row, TableV2Header, TableV2Cell, BadgeV2, ButtonV2, Icon, TextV2, TabsV2, Flex, ModalV2 } from '@stagwell-marketing-cloud/smc-components'
import { mockProjects, projectStudies, mockRespondents } from '../data/mockData'
import { useApp } from '../context/AppContext'

type FilterOption = { value: string; label: string }

type OverviewTab = 'overview' | 'user-level' | 'theme-level' | 'question-level'

const OverviewPage = () => {
  const { projectId, studyId } = useParams<{ projectId: string; studyId: string }>()
  const navigate = useNavigate()
  const { themeData, totalResponses, questions } = useApp()
  const [activeTab, setActiveTab] = useState<OverviewTab>('overview')
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set([1]))
  const [expandedThemes, setExpandedThemes] = useState<Set<string>>(new Set())
  const [expandedRespondents, setExpandedRespondents] = useState<Set<string>>(new Set())
  const [themeSentimentFilter, setThemeSentimentFilter] = useState<string>('all')
  const [selectedQuestionForResponses, setSelectedQuestionForResponses] = useState<number | null>(null)
  
  // Filter states for User Level tab
  const [genderFilter, setGenderFilter] = useState<string>('all')
  const [ageFilter, setAgeFilter] = useState<string>('all')
  const [locationFilter, setLocationFilter] = useState<string>('all')
  const [sentimentFilter, setSentimentFilter] = useState<string>('all')

  const project = mockProjects.find(p => p.id === projectId)
  const study = projectId && studyId ? projectStudies[projectId]?.find(s => s.id === studyId) : null

  if (!project || !study) {
    return (
      <Flex direction="column" style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
        <Flex direction="column" flex="1" align="center" justify="center" style={{ color: "#4b5563" }}>
          <TextV2 variant="body2">Study not found.</TextV2>
        </Flex>
      </Flex>
    )
  }

  // Calculate sentiment data
  const positiveCount = Math.round(totalResponses * 0.68)
  const neutralCount = Math.round(totalResponses * 0.22)
  const negativeCount = totalResponses - positiveCount - neutralCount

  const sentimentData = [
    { name: 'Positive', value: positiveCount, percentage: 68, color: '#10b981' },
    { name: 'Neutral', value: neutralCount, percentage: 22, color: '#6b7280' },
    { name: 'Negative', value: negativeCount, percentage: 10, color: '#ef4444' }
  ]

  // Prepare theme distribution data (top 7 themes)
  const themeDistributionData = themeData.slice(0, 7).map((theme, index) => ({
    name: theme.name,
    responses: theme.mentions,
    color: ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#a78bfa', '#9ca3af'][index]
  }))

  const totalThemes = themeData.length
  const avgSentiment = 'Positive'
  const positiveRate = 68
  const confidenceScore = 94

  // Get unique filter values
  const uniqueGenders = useMemo(() => Array.from(new Set(mockRespondents.map(r => r.gender))), [])
  const uniqueAges = useMemo(() => Array.from(new Set(mockRespondents.map(r => r.age.toString()))).sort((a, b) => parseInt(a) - parseInt(b)), [])
  const uniqueLocations = useMemo(() => Array.from(new Set(mockRespondents.map(r => r.location))), [])
  const uniqueSentiments = useMemo(() => Array.from(new Set(mockRespondents.map(r => r.sentiment))), [])

  // Prepare filter options for SelectV2
  const genderOptions: FilterOption[] = useMemo(() => [
    { value: 'all', label: 'All Genders' },
    ...uniqueGenders.map(g => ({ value: g, label: g }))
  ], [uniqueGenders])

  const ageOptions: FilterOption[] = useMemo(() => [
    { value: 'all', label: 'All Ages' },
    ...uniqueAges.map(a => ({ value: a, label: a }))
  ], [uniqueAges])

  const locationOptions: FilterOption[] = useMemo(() => [
    { value: 'all', label: 'All Locations' },
    ...uniqueLocations.map(l => ({ value: l, label: l }))
  ], [uniqueLocations])

  const sentimentOptions: FilterOption[] = useMemo(() => [
    { value: 'all', label: 'All Sentiments' },
    ...uniqueSentiments.map(s => ({ value: s, label: s.charAt(0).toUpperCase() + s.slice(1) }))
  ], [uniqueSentiments])

  const themeSentimentOptions: FilterOption[] = [
    { value: 'all', label: 'All Sentiments' },
    { value: 'positive', label: 'Positive' },
    { value: 'neutral', label: 'Neutral' },
    { value: 'negative', label: 'Negative' }
  ]

  // Calculate theme-level statistics
  const totalThemesCount = themeData.length
  const totalMentions = themeData.reduce((sum, theme) => sum + theme.mentions, 0)
  const avgMentionsPerTheme = totalMentions / totalThemesCount

  // Filter themes based on sentiment
  const filteredThemes = useMemo(() => {
    return themeData.filter(theme => {
      if (themeSentimentFilter !== 'all' && theme.overallSentiment !== themeSentimentFilter) return false
      return true
    })
  }, [themeData, themeSentimentFilter])

  // Filter respondents based on selected filters
  const filteredRespondents = useMemo(() => {
    return mockRespondents.filter(respondent => {
      if (genderFilter !== 'all' && respondent.gender !== genderFilter) return false
      if (ageFilter !== 'all' && respondent.age.toString() !== ageFilter) return false
      if (locationFilter !== 'all' && respondent.location !== locationFilter) return false
      if (sentimentFilter !== 'all' && respondent.sentiment !== sentimentFilter) return false
      return true
    })
  }, [genderFilter, ageFilter, locationFilter, sentimentFilter])

  // Get selected filter options
  const selectedGenderOption = genderOptions.find(opt => opt.value === genderFilter) || genderOptions[0]
  const selectedAgeOption = ageOptions.find(opt => opt.value === ageFilter) || ageOptions[0]
  const selectedLocationOption = locationOptions.find(opt => opt.value === locationFilter) || locationOptions[0]
  const selectedSentimentOption = sentimentOptions.find(opt => opt.value === sentimentFilter) || sentimentOptions[0]
  const selectedThemeSentimentOption = themeSentimentOptions.find(opt => opt.value === themeSentimentFilter) || themeSentimentOptions[0]

  return (
    <Flex direction="column" style={{ minHeight: "100vh", backgroundColor: "#f8fafc" }}>
      <Flex direction="column" flex="1">
        {/* Study Header - Matching CodeframeReviewPage style */}
        <div style={{ 
          backgroundColor: "#f8fafc",
          padding: "24px 32px",
        }}>
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            {/* Main Card Container */}
            <div style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "24px",
              boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
              border: "0.5px solid #e5e7eb"
            }}>
              {/* Main Header Row */}
              <Flex direction="row" align="center" justify="space-between" gap="x4" style={{ flexWrap: "wrap", minHeight: "48px" }}>
                {/* Left: Title Section */}
                <Flex direction="row" align="center" gap="x3" flex="1" style={{ minWidth: "300px" }}>
                  <Flex
                    direction="row"
                    align="center"
                    justify="center"
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      backgroundColor: "#eff6ff",
                      color: "#3b82f6",
                      flexShrink: 0,
                    }}
                  >
                    <Icon name="dashboard" style={{ fontSize: "24px" }} />
                  </Flex>
                  <Flex direction="column" gap="x1" style={{ minWidth: 0 }}>
                    <TextV2 variant="heading2" style={{ fontWeight: 700, color: "#0f172a" }}>
                      {study.name}
                    </TextV2>
                  </Flex>
                </Flex>

                {/* Right: Tabs and Button */}
                <Flex direction="row" align="center" gap="x3" style={{ flexShrink: 0 }}>
                  <TabsV2
                    variant="block"
                    size="medium"
                    tabs={[
                      { key: 'overview', text: 'Overview' },
                      { key: 'user-level', text: 'User Level' },
                      { key: 'theme-level', text: 'Theme Level' },
                      { key: 'question-level', text: 'Question Level' },
                    ]}
                    selectedTabKey={activeTab}
                    onChange={(key) => setActiveTab(key as OverviewTab)}
                  />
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
                </Flex>
              </Flex>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">

          {/* Overview Tab Content */}
          {activeTab === 'overview' && (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {/* Total Responses */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <Flex direction="row" justify="space-between" align="center" style={{ marginBottom: "8px" }}>
                    <TextV2 variant="label3" style={{ color: "#4b5563" }}>Total Responses</TextV2>
                  </Flex>
                  <TextV2 variant="display3" style={{ fontWeight: 700 }}>{totalResponses.toLocaleString()}</TextV2>
                  <TextV2 variant="label3" style={{ color: "#6b7280", marginTop: "4px" }}>Successfully Analyzed</TextV2>
                </div>

                {/* Themes Identified */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <Flex direction="row" justify="space-between" align="center" style={{ marginBottom: "8px" }}>
                    <TextV2 variant="label3" style={{ color: "#4b5563" }}>Themes Identified</TextV2>
                  </Flex>
                  <TextV2 variant="display3" style={{ fontWeight: 700 }}>{totalThemes}</TextV2>
                  <TextV2 variant="label3" style={{ color: "#6b7280", marginTop: "4px" }}>From codeframe</TextV2>
                </div>

                {/* Avg Sentiment */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 bg-green-50">
                  <Flex direction="row" justify="space-between" align="center" style={{ marginBottom: "8px" }}>
                    <TextV2 variant="label3" style={{ color: "#4b5563" }}>Avg Sentiment</TextV2>
                  </Flex>
                  <TextV2 variant="display3" style={{ fontWeight: 700 }}>{avgSentiment}</TextV2>
                  <TextV2 variant="label3" style={{ color: "#6b7280", marginTop: "4px" }}>{positiveRate}% positive rate</TextV2>
                </div>

                {/* Confidence Score */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <Flex direction="row" justify="space-between" align="center" style={{ marginBottom: "8px" }}>
                    <TextV2 variant="label3" style={{ color: "#4b5563" }}>Confidence Score</TextV2>
                  </Flex>
                  <TextV2 variant="display3" style={{ fontWeight: 700 }}>{confidenceScore}%</TextV2>
                  <TextV2 variant="label3" style={{ color: "#6b7280", marginTop: "4px" }}>AI Classification</TextV2>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Theme Distribution */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="mb-4">
                    <TextV2 variant="heading3" style={{ fontWeight: 600 }}>Theme Distribution</TextV2>
                    <TextV2 variant="body3" style={{ color: "#4b5563", marginTop: "4px" }}>Frequency of themes across all responses</TextV2>
                    <TextV2 variant="label3" style={{ color: "#6b7280", marginTop: "4px" }}>{themeDistributionData.length} Themes</TextV2>
                  </div>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={themeDistributionData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                      <XAxis 
                        dataKey="name" 
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        tick={{ fontSize: 12 }}
                        interval={0}
                      />
                      <YAxis 
                        tick={{ fontSize: 12 }}
                        label={{ value: 'Responses', angle: -90, position: 'insideLeft' }}
                      />
                      <Tooltip />
                      <Bar dataKey="responses" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Sentiment Distribution */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="mb-4">
                    <TextV2 variant="heading3" style={{ fontWeight: 600 }}>Sentiment Distribution</TextV2>
                    <TextV2 variant="body3" style={{ color: "#4b5563", marginTop: "4px" }}>Overall sentiment across all responses</TextV2>
                    <TextV2 variant="label3" style={{ color: "#6b7280", marginTop: "4px" }}>{totalResponses.toLocaleString()} Total</TextV2>
                  </div>
                  <div className="flex items-center justify-center">
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={sentimentData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {sentimentData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 space-y-2">
                    {sentimentData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          />
                          <TextV2 variant="body3" style={{ fontWeight: 500 }}>{item.name}</TextV2>
                        </div>
                        <div className="flex items-center space-x-4">
                          <TextV2 variant="body3" style={{ color: "#4b5563" }}>
                            {item.value.toLocaleString()} responses
                          </TextV2>
                          <TextV2 variant="body3" style={{ fontWeight: 600 }}>
                            {item.percentage}%
                          </TextV2>
                          {item.name === 'Positive' && (
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                          )}
                          {item.name === 'Neutral' && (
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
                            </svg>
                          )}
                          {item.name === 'Negative' && (
                            <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                            </svg>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* User Level Tab Content */}
          {activeTab === 'user-level' && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 w-full">
              <div className="p-6 border-b border-gray-200">
                <TextV2 variant="display2" style={{ fontWeight: 700, marginBottom: "8px" }}>Respondent-Level Analysis</TextV2>
                <TextV2 variant="body3" style={{ color: "#4b5563" }}>Individual respondent insights including demographics, themes, and sentiment.</TextV2>
              </div>

              {/* Summary Statistics */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-gray-200">
                <div>
                  <TextV2 variant="label3" style={{ color: "#4b5563", marginBottom: "4px" }}>Total Respondents</TextV2>
                  <TextV2 variant="display2" style={{ fontWeight: 700 }}>{filteredRespondents.length}</TextV2>
                </div>
                <div>
                  <TextV2 variant="label3" style={{ color: "#4b5563", marginBottom: "4px" }}>Avg Responses per User</TextV2>
                  <TextV2 variant="display2" style={{ fontWeight: 700 }}>
                    {filteredRespondents.length > 0 
                      ? (filteredRespondents.reduce((sum, r) => sum + r.responses, 0) / filteredRespondents.length).toFixed(1)
                      : '0.0'}
                  </TextV2>
                </div>
                <div>
                  <TextV2 variant="label3" style={{ color: "#4b5563", marginBottom: "4px" }}>Most Common Theme</TextV2>
                  <TextV2 variant="display2" style={{ fontWeight: 700 }}>
                    {(() => {
                      if (filteredRespondents.length === 0) return 'N/A'
                      const themeCounts: Record<string, number> = {}
                      filteredRespondents.forEach(r => {
                        themeCounts[r.theme] = (themeCounts[r.theme] || 0) + 1
                      })
                      return Object.entries(themeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'
                    })()}
                  </TextV2>
                </div>
              </div>

              {/* Respondent Table */}
              <div className="p-6 overflow-x-auto">
                <TableV2>
                  <thead>
                    <TableV2Row header>
                      <TableV2Header>Respondent ID</TableV2Header>
                      <TableV2Header>
                        <div style={{ minWidth: '150px' }}>
                          <SelectV2<FilterOption>
                            value={selectedGenderOption}
                            onChange={(option) => {
                              const selected = Array.isArray(option) ? option[0] : option
                              if (selected) {
                                setGenderFilter(selected.value)
                              }
                            }}
                            options={genderOptions}
                            placeholder="Gender"
                            size="small"
                            isSearchable={false}
                          />
                        </div>
                      </TableV2Header>
                      <TableV2Header>
                        <div style={{ minWidth: '120px' }}>
                          <SelectV2<FilterOption>
                            value={selectedAgeOption}
                            onChange={(option) => {
                              const selected = Array.isArray(option) ? option[0] : option
                              if (selected) {
                                setAgeFilter(selected.value)
                              }
                            }}
                            options={ageOptions}
                            placeholder="Age"
                            size="small"
                            isSearchable={false}
                          />
                        </div>
                      </TableV2Header>
                      <TableV2Header>
                        <div style={{ minWidth: '150px' }}>
                          <SelectV2<FilterOption>
                            value={selectedLocationOption}
                            onChange={(option) => {
                              const selected = Array.isArray(option) ? option[0] : option
                              if (selected) {
                                setLocationFilter(selected.value)
                              }
                            }}
                            options={locationOptions}
                            placeholder="Location"
                            size="small"
                            isSearchable={false}
                          />
                        </div>
                      </TableV2Header>
                      <TableV2Header>Responses</TableV2Header>
                      <TableV2Header>Dominant Theme</TableV2Header>
                      <TableV2Header>
                        <div style={{ minWidth: '150px' }}>
                          <SelectV2<FilterOption>
                            value={selectedSentimentOption}
                            onChange={(option) => {
                              const selected = Array.isArray(option) ? option[0] : option
                              if (selected) {
                                setSentimentFilter(selected.value)
                              }
                            }}
                            options={sentimentOptions}
                            placeholder="Sentiment"
                            size="small"
                            isSearchable={false}
                          />
                        </div>
                      </TableV2Header>
                      <TableV2Header>Actions</TableV2Header>
                    </TableV2Row>
                  </thead>
                  <tbody>
                    {filteredRespondents.length === 0 ? (
                      <TableV2Row>
                        <TableV2Cell colSpan={8} style={{ textAlign: 'center', padding: '32px', color: '#6b7280' }}>
                          No respondents match the selected filters.
                        </TableV2Cell>
                      </TableV2Row>
                    ) : (
                      filteredRespondents.map((respondent) => {
                        const isExpanded = expandedRespondents.has(respondent.id)
                        const sentimentStatusMap: Record<string, 'success' | 'warning' | 'danger'> = {
                          positive: 'success',
                          neutral: 'warning',
                          negative: 'danger',
                        }
                        return (
                          <>
                            <TableV2Row key={respondent.id}>
                              <TableV2Cell>
                                <TextV2 variant="body2" style={{ fontWeight: 500 }}>{respondent.id}</TextV2>
                              </TableV2Cell>
                              <TableV2Cell>
                                <TextV2 variant="body2">{respondent.gender}</TextV2>
                              </TableV2Cell>
                              <TableV2Cell>
                                <TextV2 variant="body2">{respondent.age}</TextV2>
                              </TableV2Cell>
                              <TableV2Cell>
                                <TextV2 variant="body2">{respondent.location}</TextV2>
                              </TableV2Cell>
                              <TableV2Cell>
                                <TextV2 variant="body2">{respondent.responses}</TextV2>
                              </TableV2Cell>
                              <TableV2Cell>
                                <BadgeV2 label={respondent.theme} variant="outlined" />
                              </TableV2Cell>
                              <TableV2Cell>
                                <BadgeV2
                                  label={respondent.sentiment.charAt(0).toUpperCase() + respondent.sentiment.slice(1)}
                                  status={sentimentStatusMap[respondent.sentiment] || 'warning'}
                                />
                              </TableV2Cell>
                              <TableV2Cell>
                                <ButtonV2
                                  variant="tertiary"
                                  size="small"
                                  onClick={() => {
                                    const newExpanded = new Set(expandedRespondents)
                                    if (isExpanded) {
                                      newExpanded.delete(respondent.id)
                                    } else {
                                      newExpanded.add(respondent.id)
                                    }
                                    setExpandedRespondents(newExpanded)
                                  }}
                                >
                                  {isExpanded ? 'Hide' : 'View Details'}
                                  <Icon name={isExpanded ? 'expand_less' : 'expand_more'} />
                                </ButtonV2>
                              </TableV2Cell>
                            </TableV2Row>
                            {isExpanded && respondent.responseDetails && respondent.responseDetails.length > 0 && (
                              <TableV2Row>
                                <TableV2Cell colSpan={8} style={{ padding: '24px', backgroundColor: '#f9fafb' }}>
                                  <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
                                    <div style={{ overflowX: 'auto' }}>
                                      <TableV2>
                                        <thead>
                                          <TableV2Row header>
                                            <TableV2Header>Question</TableV2Header>
                                            <TableV2Header>Text</TableV2Header>
                                            <TableV2Header>Theme</TableV2Header>
                                            <TableV2Header>Sentiment</TableV2Header>
                                          </TableV2Row>
                                        </thead>
                                        <tbody>
                                          {respondent.responseDetails.map((detail, index) => {
                                            const question = questions.find(q => q.id === detail.questionId)
                                            return (
                                              <TableV2Row key={index}>
                                                <TableV2Cell>
                                                  <TextV2 variant="body2" style={{ fontWeight: 500 }}>
                                                    {question ? question.question : `Q${detail.questionId}`}
                                                  </TextV2>
                                                </TableV2Cell>
                                                <TableV2Cell>
                                                  <TextV2 variant="body2">{detail.text}</TextV2>
                                                </TableV2Cell>
                                                <TableV2Cell>
                                                  <BadgeV2 label={detail.theme} variant="outlined" />
                                                </TableV2Cell>
                                                <TableV2Cell>
                                                  <BadgeV2
                                                    label={detail.sentiment.charAt(0).toUpperCase() + detail.sentiment.slice(1)}
                                                    status={sentimentStatusMap[detail.sentiment] || 'info'}
                                                  />
                                                </TableV2Cell>
                                              </TableV2Row>
                                            )
                                          })}
                                        </tbody>
                                      </TableV2>
                                    </div>
                                  </div>
                                </TableV2Cell>
                              </TableV2Row>
                            )}
                          </>
                        )
                      })
                    )}
                  </tbody>
                </TableV2>
              </div>
            </div>
          )}

          {/* Question Level Tab Content */}
          {activeTab === 'question-level' && (
            <div className="space-y-4 w-full">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 w-full">
                <TextV2 variant="display2" style={{ fontWeight: 700, marginBottom: "8px" }}>Question-Level Analysis</TextV2>
                <TextV2 variant="body3" style={{ color: "#4b5563" }}>Theme distribution and sentiment analysis for each survey question.</TextV2>
              </div>

              {/* Question Cards */}
              {questions.map((question) => {
                const isExpanded = expandedQuestions.has(question.id)
                const maxThemeCount = question.themeDistribution 
                  ? Math.max(...question.themeDistribution.map(t => t.count))
                  : 0

                return (
                  <div key={question.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden w-full">
                    {/* Question Header */}
                    <ButtonV2
                      variant="ghost"
                      onClick={() => {
                        const newExpanded = new Set(expandedQuestions)
                        if (isExpanded) {
                          newExpanded.delete(question.id)
                        } else {
                          newExpanded.add(question.id)
                        }
                        setExpandedQuestions(newExpanded)
                      }}
                      aria-label={isExpanded ? `Collapse question ${question.id}` : `Expand question ${question.id}`}
                      aria-expanded={isExpanded}
                      style={{ width: "100%", padding: "28px 24px", justifyContent: "space-between", textAlign: "left", minHeight: "100px" }}
                    >
                      <Flex direction="column" flex="1" gap="x3" style={{ width: "100%" }}>
                        <TextV2 variant="heading3" style={{ fontWeight: 600, fontSize: "18px", lineHeight: "1.5", color: "#111827" }}>
                          Q{question.id}: {question.question}
                        </TextV2>
                        <Flex direction="row" align="center" justify="space-between" gap="x4" style={{ width: "100%", marginTop: "4px" }}>
                          <TextV2 variant="body2" style={{ color: "#6b7280", fontSize: "14px", fontWeight: 400 }}>
                            {question.responses.toLocaleString()} responses
                          </TextV2>
                          <Flex direction="row" align="center" gap="x2" style={{ flexShrink: 0 }}>
                            <BadgeV2 
                              label={`${question.positive.percentage}% Positive`} 
                              status="success"
                              variant="filled"
                            />
                            <BadgeV2 
                              label={`${question.neutral.percentage}% Neutral`} 
                              status="neutral"
                              variant="filled"
                            />
                            <BadgeV2 
                              label={`${question.negative.percentage}% Negative`} 
                              status="danger"
                              variant="filled"
                            />
                          </Flex>
                          <Icon 
                            name="expand_more" 
                            style={{ 
                              fontSize: "20px", 
                              color: "#9ca3af",
                              transform: isExpanded ? "rotate(180deg)" : "none",
                              transition: "transform 0.2s",
                              flexShrink: 0,
                              marginLeft: "8px"
                            }} 
                          />
                        </Flex>
                      </Flex>
                    </ButtonV2>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <div className="px-6 pb-6 space-y-6 border-t border-gray-200">
                        {/* Sentiment Breakdown - Semi-circular Gauge */}
                        <div>
                          <TextV2 variant="label2" style={{ fontWeight: 600, marginBottom: "20px" }}>Sentiment Breakdown</TextV2>
                          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
                            {/* Semi-circular Gauge Chart */}
                            <div style={{ width: "100%", maxWidth: "400px", height: "200px", position: "relative" }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie
                                    data={[
                                      { name: 'Positive', value: question.positive.percentage, color: '#10b981' },
                                      { name: 'Neutral', value: question.neutral.percentage, color: '#6b7280' },
                                      { name: 'Negative', value: question.negative.percentage, color: '#ef4444' }
                                    ]}
                                    cx="50%"
                                    cy="100%"
                                    startAngle={180}
                                    endAngle={0}
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={2}
                                    dataKey="value"
                                  >
                                    {[
                                      { name: 'Positive', value: question.positive.percentage, color: '#10b981' },
                                      { name: 'Neutral', value: question.neutral.percentage, color: '#6b7280' },
                                      { name: 'Negative', value: question.negative.percentage, color: '#ef4444' }
                                    ].map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                  </Pie>
                                </PieChart>
                              </ResponsiveContainer>
                              {/* Center Text - Positioned at the center of the semi-circle */}
                              <div style={{ 
                                position: "absolute", 
                                bottom: "20px", 
                                left: "50%", 
                                transform: "translateX(-50%)",
                                textAlign: "center",
                                pointerEvents: "none",
                                zIndex: 10
                              }}>
                                <div style={{ fontSize: "24px", fontWeight: 700, color: "#111827", lineHeight: "1.2", marginBottom: "4px" }}>
                                  {question.responses.toLocaleString()}
                                </div>
                                <div style={{ fontSize: "14px", fontWeight: 500, color: "#6b7280", lineHeight: "1.2" }}>
                                  responses
                                </div>
                              </div>
                            </div>
                            {/* Legend */}
                            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
                              <Flex direction="row" align="center" gap="x3">
                                <div style={{ width: "12px", height: "12px", backgroundColor: "#10b981", borderRadius: "2px", flexShrink: 0 }} />
                                <TextV2 variant="body3" style={{ color: "#374151" }}>
                                  Positive {question.positive.percentage}%
                                </TextV2>
                              </Flex>
                              <Flex direction="row" align="center" gap="x3">
                                <div style={{ width: "12px", height: "12px", backgroundColor: "#6b7280", borderRadius: "2px", flexShrink: 0 }} />
                                <TextV2 variant="body3" style={{ color: "#374151" }}>
                                  Neutral {question.neutral.percentage}%
                                </TextV2>
                              </Flex>
                              <Flex direction="row" align="center" gap="x3">
                                <div style={{ width: "12px", height: "12px", backgroundColor: "#ef4444", borderRadius: "2px", flexShrink: 0 }} />
                                <TextV2 variant="body3" style={{ color: "#374151" }}>
                                  Negative {question.negative.percentage}%
                                </TextV2>
                              </Flex>
                            </div>
                          </div>
                        </div>

                        {/* Theme Distribution - Horizontal Stacked Bar Chart */}
                        {question.themeDistribution && question.themeDistribution.length > 0 && (
                          <div>
                            <TextV2 variant="label2" style={{ fontWeight: 600, marginBottom: "16px" }}>Theme Distribution</TextV2>
                            {/* Stacked Bars */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                              {(() => {
                                const maxMentions = Math.max(...question.themeDistribution.map(t => t.count));
                                return question.themeDistribution.map((theme, index) => {
                                  // Calculate sentiment counts proportionally based on question sentiment percentages
                                  const positiveCount = Math.round(theme.count * (question.positive.percentage / 100));
                                  const neutralCount = Math.round(theme.count * (question.neutral.percentage / 100));
                                  const negativeCount = theme.count - positiveCount - neutralCount;
                                  
                                  // Calculate bar width proportional to max mentions
                                  const barWidthPercent = (theme.count / maxMentions) * 100;
                                  
                                  // Calculate segment widths as percentages of the bar's total width
                                  const positiveWidthPercent = (positiveCount / theme.count) * 100;
                                  const neutralWidthPercent = (neutralCount / theme.count) * 100;
                                  const negativeWidthPercent = (negativeCount / theme.count) * 100;
                                  
                                  return (
                                    <div key={index} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                                      <div style={{ minWidth: "140px", flexShrink: 0 }}>
                                        <TextV2 variant="body3" style={{ fontWeight: 500, color: "#374151" }}>
                                          {theme.theme}
                                        </TextV2>
                                      </div>
                                      <div style={{ flex: "1", position: "relative", height: "24px" }}>
                                        <div style={{ 
                                          display: "flex", 
                                          height: "100%", 
                                          borderRadius: "4px", 
                                          overflow: "hidden",
                                          width: `${barWidthPercent}%`
                                        }}>
                                          {positiveCount > 0 && (
                                            <div
                                              style={{
                                                width: `${positiveWidthPercent}%`,
                                                backgroundColor: "#10b981",
                                                height: "100%",
                                              }}
                                            />
                                          )}
                                          {neutralCount > 0 && (
                                            <div
                                              style={{
                                                width: `${neutralWidthPercent}%`,
                                                backgroundColor: "#6b7280",
                                                height: "100%",
                                              }}
                                            />
                                          )}
                                          {negativeCount > 0 && (
                                            <div
                                              style={{
                                                width: `${negativeWidthPercent}%`,
                                                backgroundColor: "#ef4444",
                                                height: "100%",
                                              }}
                                            />
                                          )}
                                        </div>
                                      </div>
                                      <div style={{ minWidth: "80px", textAlign: "right", flexShrink: 0 }}>
                                        <TextV2 variant="body3" style={{ color: "#4b5563", fontSize: "12px" }}>
                                          {theme.count.toLocaleString()} mentions
                                        </TextV2>
                                      </div>
                                    </div>
                                  );
                                });
                              })()}
                            </div>
                          </div>
                        )}

                        {/* Show Evidences Button */}
                        {question.sampleResponses && question.sampleResponses.length > 0 && (
                          <Flex justify="center" style={{ marginTop: "24px" }}>
                            <ButtonV2
                              variant="secondary"
                              size="medium"
                              onClick={() => setSelectedQuestionForResponses(question.id)}
                              endIcon="open_in_new"
                              style={{ color: "#10b981" }}
                            >
                              Show evidences
                            </ButtonV2>
                          </Flex>
                        )}

                      </div>
                    )}
                  </div>
                )
              })}

              {/* Responses Modal */}
              {selectedQuestionForResponses && (() => {
                const selectedQuestion = questions.find(q => q.id === selectedQuestionForResponses)
                if (!selectedQuestion || !selectedQuestion.sampleResponses) return null
                
                return (
                  <ModalV2
                    isOpen={true}
                    onClose={() => setSelectedQuestionForResponses(null)}
                    title={`All Responses - Q${selectedQuestion.id}`}
                    description={selectedQuestion.question}
                    size="large"
                    width="900px"
                  >
                    <div style={{ 
                      maxHeight: "70vh", 
                      overflowY: "auto", 
                      padding: "8px 0"
                    }}>
                      <Flex direction="column" gap="x3">
                        {selectedQuestion.sampleResponses.map((response, index) => {
                          // Determine sentiment based on reasoning or use a default
                          const getSentiment = (reasoning: string): 'positive' | 'neutral' | 'negative' => {
                            const lower = reasoning.toLowerCase()
                            if (lower.includes('positive') || lower.includes('appreciation') || lower.includes('love') || lower.includes('excellent') || lower.includes('quality') || lower.includes('great')) {
                              return 'positive'
                            }
                            if (lower.includes('negative') || lower.includes('concern') || lower.includes('needs improvement') || lower.includes('issue') || lower.includes('problem')) {
                              return 'negative'
                            }
                            return 'neutral'
                          }
                          
                          const sentiment = getSentiment(response.reasoning)
                          const sentimentConfig = {
                            positive: { bg: "#ecfdf5", border: "#10b981", icon: "sentiment_satisfied", label: "Positive" },
                            neutral: { bg: "#f3f4f6", border: "#6b7280", icon: "sentiment_neutral", label: "Neutral" },
                            negative: { bg: "#fef2f2", border: "#ef4444", icon: "sentiment_dissatisfied", label: "Negative" }
                          }[sentiment]

                          return (
                            <div
                              key={index}
                              style={{
                                backgroundColor: sentimentConfig.bg,
                                border: `1px solid ${sentimentConfig.border}`,
                                borderRadius: "8px",
                                padding: "16px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "12px"
                              }}
                            >
                              {/* Sentiment Badge */}
                              <Flex direction="row" align="center" gap="x2">
                                <Icon name={sentimentConfig.icon} style={{ fontSize: "20px", color: sentimentConfig.border }} />
                                <BadgeV2 
                                  label={sentimentConfig.label} 
                                  status={sentiment === 'positive' ? 'success' : sentiment === 'negative' ? 'danger' : 'neutral'}
                                  variant="filled"
                                />
                              </Flex>

                              {/* Quote */}
                              <TextV2 variant="body2" style={{ color: "#111827", fontStyle: "italic" }}>
                                "{response.verbatim}"
                              </TextV2>

                              {/* Reasoning */}
                              <div style={{ 
                                backgroundColor: "white", 
                                borderRadius: "6px", 
                                padding: "12px",
                                border: "1px solid #e5e7eb"
                              }}>
                                <TextV2 variant="label3" style={{ fontWeight: 600, color: "#6b7280", marginBottom: "4px" }}>
                                  Reasoning
                                </TextV2>
                                <TextV2 variant="body3" style={{ color: "#4b5563" }}>
                                  {response.reasoning}
                                </TextV2>
                              </div>

                              {/* Respondent ID */}
                              <TextV2 variant="label3" style={{ color: "#9ca3af", fontSize: "11px" }}>
                                {response.respondentId}
                              </TextV2>
                            </div>
                          )
                        })}
                      </Flex>
                    </div>
                  </ModalV2>
                )
              })()}
            </div>
          )}

          {/* Theme Level Tab Content */}
          {activeTab === 'theme-level' && (
            <div className="space-y-4 w-full">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 w-full">
                <TextV2 variant="display2" style={{ fontWeight: 700, marginBottom: "8px" }}>Theme-Level Analysis</TextV2>
                <TextV2 variant="body3" style={{ color: "#4b5563" }}>Comprehensive theme insights with mentions, sentiment, and response details.</TextV2>
              </div>

              {/* Summary Statistics */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                <div>
                  <TextV2 variant="label3" style={{ color: "#4b5563", marginBottom: "4px" }}>Total Themes</TextV2>
                  <TextV2 variant="display2" style={{ fontWeight: 700 }}>{totalThemesCount}</TextV2>
                </div>
                <div>
                  <TextV2 variant="label3" style={{ color: "#4b5563", marginBottom: "4px" }}>Total Mentions</TextV2>
                  <TextV2 variant="display2" style={{ fontWeight: 700 }}>{totalMentions.toLocaleString()}</TextV2>
                </div>
                <div>
                  <TextV2 variant="label3" style={{ color: "#4b5563", marginBottom: "4px" }}>Avg Mentions per Theme</TextV2>
                  <TextV2 variant="display2" style={{ fontWeight: 700 }}>{Math.round(avgMentionsPerTheme)}</TextV2>
                </div>
              </div>

              {/* Theme Table */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden w-full">
                <div className="p-6 overflow-x-auto w-full">
                  <TableV2>
                    <thead>
                      <TableV2Row header>
                        <TableV2Header>Theme Name</TableV2Header>
                        <TableV2Header>Mentions</TableV2Header>
                        <TableV2Header>Respondents</TableV2Header>
                        <TableV2Header>% of Total</TableV2Header>
                        <TableV2Header>
                          <div style={{ minWidth: '150px' }}>
                            <SelectV2<FilterOption>
                              value={selectedThemeSentimentOption}
                              onChange={(option) => {
                                const selected = Array.isArray(option) ? option[0] : option
                                if (selected) {
                                  setThemeSentimentFilter(selected.value)
                                }
                              }}
                              options={themeSentimentOptions}
                              placeholder="Filter by Sentiment"
                              size="small"
                              isSearchable={false}
                            />
                          </div>
                        </TableV2Header>
                        <TableV2Header>Actions</TableV2Header>
                      </TableV2Row>
                    </thead>
                    <tbody>
                      {filteredThemes.map((theme) => {
                        const isExpanded = expandedThemes.has(theme.name)
                        const neutralPercentage = 100 - Math.round(theme.positive * 100) - Math.round(theme.negative * 100)
                        const themeSentimentStatusMap: Record<string, 'success' | 'info' | 'danger'> = {
                          positive: 'success',
                          mixed: 'info',
                          negative: 'danger',
                        }
                        
                        return (
                          <>
                            <TableV2Row key={theme.name}>
                              <TableV2Cell>
                                <TextV2 variant="body2" style={{ fontWeight: 500 }}>{theme.name}</TextV2>
                              </TableV2Cell>
                              <TableV2Cell>
                                <TextV2 variant="body2">{theme.mentions.toLocaleString()}</TextV2>
                              </TableV2Cell>
                              <TableV2Cell>
                                <TextV2 variant="body2">{theme.respondents?.toLocaleString() || '-'}</TextV2>
                              </TableV2Cell>
                              <TableV2Cell>
                                <TextV2 variant="body2">{theme.percentageOfTotal || 0}%</TextV2>
                              </TableV2Cell>
                              <TableV2Cell>
                                <BadgeV2
                                  label={theme.overallSentiment ? theme.overallSentiment.charAt(0).toUpperCase() + theme.overallSentiment.slice(1) : '-'}
                                  status={theme.overallSentiment ? themeSentimentStatusMap[theme.overallSentiment] || 'neutral' : 'neutral'}
                                />
                              </TableV2Cell>
                              <TableV2Cell>
                                <ButtonV2
                                  variant="tertiary"
                                  size="small"
                                  onClick={() => {
                                    const newExpanded = new Set(expandedThemes)
                                    if (isExpanded) {
                                      newExpanded.delete(theme.name)
                                    } else {
                                      newExpanded.add(theme.name)
                                    }
                                    setExpandedThemes(newExpanded)
                                  }}
                                >
                                  {isExpanded ? 'Hide' : 'View'}
                                  <Icon name={isExpanded ? 'expand_less' : 'expand_more'} />
                                </ButtonV2>
                              </TableV2Cell>
                            </TableV2Row>
                            {isExpanded && (
                              <TableV2Row>
                                <TableV2Cell colSpan={6} style={{ padding: '24px', backgroundColor: '#f9fafb' }}>
                                  <div className="space-y-6">
                                    {/* Sentiment Distribution */}
                                    <div>
                                      <h4 className="text-sm font-semibold text-gray-900 mb-4">Sentiment Distribution</h4>
                                      <div className="space-y-2">
                                        <div>
                                          <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm text-gray-700">Positive</span>
                                            <span className="text-sm font-medium text-gray-900">{Math.round(theme.positive * 100)}%</span>
                                          </div>
                                          <div className="w-full bg-gray-200 rounded-full h-3">
                                            <div
                                              className="bg-green-600 h-3 rounded-full"
                                              style={{ width: `${theme.positive * 100}%` }}
                                            />
                                          </div>
                                        </div>
                                        <div>
                                          <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm text-gray-700">Neutral</span>
                                            <span className="text-sm font-medium text-gray-900">{neutralPercentage}%</span>
                                          </div>
                                          <div className="w-full bg-gray-200 rounded-full h-3">
                                            <div
                                              className="bg-gray-400 h-3 rounded-full"
                                              style={{ width: `${neutralPercentage}%` }}
                                            />
                                          </div>
                                        </div>
                                        <div>
                                          <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm text-gray-700">Negative</span>
                                            <span className="text-sm font-medium text-gray-900">{Math.round(theme.negative * 100)}%</span>
                                          </div>
                                          <div className="w-full bg-gray-200 rounded-full h-3">
                                            <div
                                              className="bg-red-600 h-3 rounded-full"
                                              style={{ width: `${theme.negative * 100}%` }}
                                            />
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                    {/* All Responses */}
                                    {theme.sampleResponses && theme.sampleResponses.length > 0 && (
                                      <div>
                                        <h4 className="text-sm font-semibold text-gray-900 mb-4">All Responses for {theme.name}</h4>
                                        <div className="space-y-3">
                                          {theme.sampleResponses.map((response, index) => (
                                            <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                                              <div className="flex items-start justify-between mb-2">
                                                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                                  Respondent: {response.respondentId}
                                                </span>
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                                  response.sentiment === 'positive'
                                                    ? 'bg-green-100 text-green-800'
                                                    : response.sentiment === 'negative'
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-gray-100 text-gray-800'
                                                }`}>
                                                  {response.sentiment.charAt(0).toUpperCase() + response.sentiment.slice(1)}
                                                </span>
                                              </div>
                                              <p className="text-sm text-gray-700">"{response.verbatim}"</p>
                                            </div>
                                          ))}
                                        </div>
                                        <button className="mt-4 text-sm text-primary hover:text-primary-dark font-medium">
                                          Load More Responses
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </TableV2Cell>
                              </TableV2Row>
                            )}
                          </>
                        )
                      })}
                    </tbody>
                  </TableV2>
                </div>
              </div>
            </div>
          )}
        </div>
      </Flex>
    </Flex>
  )
}

export default OverviewPage

