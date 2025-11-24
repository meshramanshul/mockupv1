import { useState, useMemo, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { mockProjects, projectStudies, mockRespondents } from '../data/mockData'
import { useApp } from '../context/AppContext'

type OverviewTab = 'overview' | 'user-level' | 'theme-level' | 'question-level'

const OverviewPage = () => {
  const { projectId, studyId } = useParams<{ projectId: string; studyId: string }>()
  const { themeData, totalResponses, questions } = useApp()
  const [activeTab, setActiveTab] = useState<OverviewTab>('overview')
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set([1]))
  const [expandedThemes, setExpandedThemes] = useState<Set<string>>(new Set())
  const [expandedRespondents, setExpandedRespondents] = useState<Set<string>>(new Set())
  const [themeSentimentFilter, setThemeSentimentFilter] = useState<string>('all')
  const [isThemeSentimentDropdownOpen, setIsThemeSentimentDropdownOpen] = useState(false)
  
  // Filter states for User Level tab
  const [genderFilter, setGenderFilter] = useState<string>('all')
  const [ageFilter, setAgeFilter] = useState<string>('all')
  const [locationFilter, setLocationFilter] = useState<string>('all')
  const [sentimentFilter, setSentimentFilter] = useState<string>('all')
  const [isGenderDropdownOpen, setIsGenderDropdownOpen] = useState(false)
  const [isAgeDropdownOpen, setIsAgeDropdownOpen] = useState(false)
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false)
  const [isSentimentDropdownOpen, setIsSentimentDropdownOpen] = useState(false)

  const project = mockProjects.find(p => p.id === projectId)
  const study = projectId && studyId ? projectStudies[projectId]?.find(s => s.id === studyId) : null

  if (!project || !study) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow flex items-center justify-center text-gray-600">
          Study not found.
        </main>
        <Footer />
      </div>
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

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      // Don't close if clicking inside a dropdown or its button
      if (target.closest('.filter-dropdown')) {
        return
      }
      setIsGenderDropdownOpen(false)
      setIsAgeDropdownOpen(false)
      setIsLocationDropdownOpen(false)
      setIsSentimentDropdownOpen(false)
      setIsThemeSentimentDropdownOpen(false)
    }
    
    if (isGenderDropdownOpen || isAgeDropdownOpen || isLocationDropdownOpen || isSentimentDropdownOpen || isThemeSentimentDropdownOpen) {
      // Use setTimeout to avoid immediate closure
      setTimeout(() => {
        document.addEventListener('click', handleClickOutside)
      }, 0)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [isGenderDropdownOpen, isAgeDropdownOpen, isLocationDropdownOpen, isSentimentDropdownOpen, isThemeSentimentDropdownOpen])

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumbs */}
          <div className="mb-4">
            <div className="text-gray-600 hover:text-gray-900 flex items-center space-x-1">
              <Link to="/projects" className="flex items-center space-x-1 hover:text-gray-900">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>Projects</span>
              </Link>
              <span className="mx-2">/</span>
              <Link to={`/projects/${project.id}`} className="text-gray-600 hover:text-gray-900">
                {project.name}
              </Link>
              <span className="mx-2">/</span>
              <Link to={`/projects/${project.id}/studies/${study.id}`} className="text-gray-900 hover:text-gray-700">
                {study.name}
              </Link>
            </div>
          </div>

          {/* Study Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{study.name}</h1>
            
            {/* Tabs */}
            <div className="flex space-x-1 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 ${
                  activeTab === 'overview'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('user-level')}
                className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 ${
                  activeTab === 'user-level'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                User Level
              </button>
              <button
                onClick={() => setActiveTab('theme-level')}
                className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 ${
                  activeTab === 'theme-level'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Theme Level
              </button>
              <button
                onClick={() => setActiveTab('question-level')}
                className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 ${
                  activeTab === 'question-level'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Question Level
              </button>
            </div>
          </div>

          {/* Overview Tab Content */}
          {activeTab === 'overview' && (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {/* Total Responses */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Total Responses</h3>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{totalResponses.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-1">Successfully Analyzed</p>
                </div>

                {/* Themes Identified */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Themes Identified</h3>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{totalThemes}</p>
                  <p className="text-xs text-gray-500 mt-1">From codeframe</p>
                </div>

                {/* Avg Sentiment */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 bg-green-50">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Avg Sentiment</h3>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{avgSentiment}</p>
                  <p className="text-xs text-gray-500 mt-1">{positiveRate}% positive rate</p>
                </div>

                {/* Confidence Score */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600">Confidence Score</h3>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{confidenceScore}%</p>
                  <p className="text-xs text-gray-500 mt-1">AI Classification</p>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Theme Distribution */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">Theme Distribution</h2>
                    <p className="text-sm text-gray-600 mt-1">Frequency of themes across all responses</p>
                    <p className="text-xs text-gray-500 mt-1">{themeDistributionData.length} Themes</p>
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
                    <h2 className="text-lg font-semibold text-gray-900">Sentiment Distribution</h2>
                    <p className="text-sm text-gray-600 mt-1">Overall sentiment across all responses</p>
                    <p className="text-xs text-gray-500 mt-1">{totalResponses.toLocaleString()} Total</p>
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
                          <span className="text-sm font-medium text-gray-900">{item.name}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-600">
                            {item.value.toLocaleString()} responses
                          </span>
                          <span className="text-sm font-semibold text-gray-900">
                            {item.percentage}%
                          </span>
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
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Respondent-Level Analysis</h2>
                <p className="text-sm text-gray-600">Individual respondent insights including demographics, themes, and sentiment.</p>
              </div>

              {/* Summary Statistics */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-gray-200">
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">Total Respondents</h3>
                  <p className="text-2xl font-bold text-gray-900">{filteredRespondents.length}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">Avg Responses per User</h3>
                  <p className="text-2xl font-bold text-gray-900">
                    {filteredRespondents.length > 0 
                      ? (filteredRespondents.reduce((sum, r) => sum + r.responses, 0) / filteredRespondents.length).toFixed(1)
                      : '0.0'}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">Most Common Theme</h3>
                  <p className="text-2xl font-bold text-gray-900">
                    {(() => {
                      if (filteredRespondents.length === 0) return 'N/A'
                      const themeCounts: Record<string, number> = {}
                      filteredRespondents.forEach(r => {
                        themeCounts[r.theme] = (themeCounts[r.theme] || 0) + 1
                      })
                      return Object.entries(themeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'
                    })()}
                  </p>
                </div>
              </div>

              {/* Respondent Table */}
              <div className="p-6 overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Respondent ID</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        <div className="relative filter-dropdown">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setIsGenderDropdownOpen(!isGenderDropdownOpen)
                              setIsAgeDropdownOpen(false)
                              setIsLocationDropdownOpen(false)
                              setIsSentimentDropdownOpen(false)
                            }}
                            className="flex items-center space-x-1 hover:text-gray-900"
                          >
                            <span>{genderFilter === 'all' ? 'All Genders' : genderFilter}</span>
                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${isGenderDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          {isGenderDropdownOpen && (
                            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[150px]" onClick={(e) => e.stopPropagation()}>
                              <button
                                onClick={() => {
                                  setGenderFilter('all')
                                  setIsGenderDropdownOpen(false)
                                }}
                                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${genderFilter === 'all' ? 'bg-gray-50 font-medium' : ''}`}
                              >
                                All Genders
                              </button>
                              {uniqueGenders.map(gender => (
                                <button
                                  key={gender}
                                  onClick={() => {
                                    setGenderFilter(gender)
                                    setIsGenderDropdownOpen(false)
                                  }}
                                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${genderFilter === gender ? 'bg-gray-50 font-medium' : ''}`}
                                >
                                  {gender}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        <div className="relative filter-dropdown">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setIsAgeDropdownOpen(!isAgeDropdownOpen)
                              setIsGenderDropdownOpen(false)
                              setIsLocationDropdownOpen(false)
                              setIsSentimentDropdownOpen(false)
                            }}
                            className="flex items-center space-x-1 hover:text-gray-900"
                          >
                            <span>{ageFilter === 'all' ? 'All Ages' : ageFilter}</span>
                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${isAgeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          {isAgeDropdownOpen && (
                            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[120px] max-h-60 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                              <button
                                onClick={() => {
                                  setAgeFilter('all')
                                  setIsAgeDropdownOpen(false)
                                }}
                                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${ageFilter === 'all' ? 'bg-gray-50 font-medium' : ''}`}
                              >
                                All Ages
                              </button>
                              {uniqueAges.map(age => (
                                <button
                                  key={age}
                                  onClick={() => {
                                    setAgeFilter(age)
                                    setIsAgeDropdownOpen(false)
                                  }}
                                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${ageFilter === age ? 'bg-gray-50 font-medium' : ''}`}
                                >
                                  {age}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        <div className="relative filter-dropdown">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setIsLocationDropdownOpen(!isLocationDropdownOpen)
                              setIsGenderDropdownOpen(false)
                              setIsAgeDropdownOpen(false)
                              setIsSentimentDropdownOpen(false)
                            }}
                            className="flex items-center space-x-1 hover:text-gray-900"
                          >
                            <span>{locationFilter === 'all' ? 'All Locations' : locationFilter}</span>
                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${isLocationDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          {isLocationDropdownOpen && (
                            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[150px]" onClick={(e) => e.stopPropagation()}>
                              <button
                                onClick={() => {
                                  setLocationFilter('all')
                                  setIsLocationDropdownOpen(false)
                                }}
                                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${locationFilter === 'all' ? 'bg-gray-50 font-medium' : ''}`}
                              >
                                All Locations
                              </button>
                              {uniqueLocations.map(location => (
                                <button
                                  key={location}
                                  onClick={() => {
                                    setLocationFilter(location)
                                    setIsLocationDropdownOpen(false)
                                  }}
                                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${locationFilter === location ? 'bg-gray-50 font-medium' : ''}`}
                                >
                                  {location}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Responses</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Dominant Theme</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        <div className="relative filter-dropdown">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              setIsSentimentDropdownOpen(!isSentimentDropdownOpen)
                              setIsGenderDropdownOpen(false)
                              setIsAgeDropdownOpen(false)
                              setIsLocationDropdownOpen(false)
                            }}
                            className="flex items-center space-x-1 hover:text-gray-900"
                          >
                            <span>{sentimentFilter === 'all' ? 'All Sentiments' : sentimentFilter.charAt(0).toUpperCase() + sentimentFilter.slice(1)}</span>
                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${isSentimentDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          {isSentimentDropdownOpen && (
                            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[150px]" onClick={(e) => e.stopPropagation()}>
                              <button
                                onClick={() => {
                                  setSentimentFilter('all')
                                  setIsSentimentDropdownOpen(false)
                                }}
                                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${sentimentFilter === 'all' ? 'bg-gray-50 font-medium' : ''}`}
                              >
                                All Sentiments
                              </button>
                              {uniqueSentiments.map(sentiment => (
                                <button
                                  key={sentiment}
                                  onClick={() => {
                                    setSentimentFilter(sentiment)
                                    setIsSentimentDropdownOpen(false)
                                  }}
                                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${sentimentFilter === sentiment ? 'bg-gray-50 font-medium' : ''}`}
                                >
                                  {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRespondents.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-gray-500">
                          No respondents match the selected filters.
                        </td>
                      </tr>
                    ) : (
                      filteredRespondents.map((respondent) => {
                        const isExpanded = expandedRespondents.has(respondent.id)
                        return (
                          <>
                            <tr key={respondent.id} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-3 px-4 text-sm font-medium text-gray-900">{respondent.id}</td>
                              <td className="py-3 px-4 text-sm text-gray-700">{respondent.gender}</td>
                              <td className="py-3 px-4 text-sm text-gray-700">{respondent.age}</td>
                              <td className="py-3 px-4 text-sm text-gray-700">{respondent.location}</td>
                              <td className="py-3 px-4 text-sm text-gray-700">{respondent.responses}</td>
                              <td className="py-3 px-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                  {respondent.theme}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  respondent.sentiment === 'positive' 
                                    ? 'bg-green-100 text-green-800' 
                                    : respondent.sentiment === 'negative'
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-gray-100 text-gray-800'
                                }`}>
                                  {respondent.sentiment.charAt(0).toUpperCase() + respondent.sentiment.slice(1)}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                <button
                                  onClick={() => {
                                    const newExpanded = new Set(expandedRespondents)
                                    if (isExpanded) {
                                      newExpanded.delete(respondent.id)
                                    } else {
                                      newExpanded.add(respondent.id)
                                    }
                                    setExpandedRespondents(newExpanded)
                                  }}
                                  className="text-sm text-primary hover:text-primary-dark font-medium flex items-center space-x-1"
                                >
                                  <span>{isExpanded ? 'Hide' : 'View Details'}</span>
                                  <svg
                                    className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </button>
                              </td>
                            </tr>
                            {isExpanded && respondent.responseDetails && respondent.responseDetails.length > 0 && (
                              <tr>
                                <td colSpan={8} className="px-6 py-6 bg-gray-50 border-b border-gray-200">
                                  <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                                    <div className="overflow-x-auto">
                                      <table className="w-full">
                                        <thead>
                                          <tr className="border-b border-gray-200 bg-gray-50">
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Question</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Text</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Theme</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Sentiment</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {respondent.responseDetails.map((detail, index) => {
                                            const question = questions.find(q => q.id === detail.questionId)
                                            return (
                                              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                                                <td className="py-3 px-4 text-sm font-medium text-gray-900">
                                                  {question ? question.question : `Q${detail.questionId}`}
                                                </td>
                                                <td className="py-3 px-4 text-sm text-gray-700">{detail.text}</td>
                                              <td className="py-3 px-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                  {detail.theme}
                                                </span>
                                              </td>
                                              <td className="py-3 px-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                  detail.sentiment === 'positive'
                                                    ? 'bg-green-100 text-green-800'
                                                    : detail.sentiment === 'negative'
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-blue-100 text-blue-800'
                                                }`}>
                                                  {detail.sentiment.charAt(0).toUpperCase() + detail.sentiment.slice(1)}
                                                </span>
                                              </td>
                                            </tr>
                                            )
                                          })}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Question Level Tab Content */}
          {activeTab === 'question-level' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Question-Level Analysis</h2>
                <p className="text-sm text-gray-600">Theme distribution and sentiment analysis for each survey question.</p>
              </div>

              {/* Question Cards */}
              {questions.map((question) => {
                const isExpanded = expandedQuestions.has(question.id)
                const maxThemeCount = question.themeDistribution 
                  ? Math.max(...question.themeDistribution.map(t => t.count))
                  : 0

                return (
                  <div key={question.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    {/* Question Header */}
                    <button
                      onClick={() => {
                        const newExpanded = new Set(expandedQuestions)
                        if (isExpanded) {
                          newExpanded.delete(question.id)
                        } else {
                          newExpanded.add(question.id)
                        }
                        setExpandedQuestions(newExpanded)
                      }}
                      className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-4 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            Q{question.id}: {question.question}
                          </h3>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-600">{question.responses.toLocaleString()} responses</span>
                          <div className="flex items-center space-x-3">
                            <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-green-50 text-green-700">
                              {question.positive.percentage}% Positive
                            </span>
                            <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-50 text-gray-700">
                              {question.neutral.percentage}% Neutral
                            </span>
                            <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-red-50 text-red-700">
                              {question.negative.percentage}% Negative
                            </span>
                          </div>
                        </div>
                      </div>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <div className="px-6 pb-6 space-y-6 border-t border-gray-200">
                        {/* Theme Distribution */}
                        {question.themeDistribution && question.themeDistribution.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900 mb-4">Theme Distribution</h4>
                            <div className="space-y-3">
                              {question.themeDistribution.map((theme, index) => (
                                <div key={index}>
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm font-medium text-gray-700">{theme.theme}</span>
                                    <span className="text-sm text-gray-600">
                                      {theme.count.toLocaleString()} ({theme.percentage}%)
                                    </span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-3">
                                    <div
                                      className="bg-primary h-3 rounded-full transition-all"
                                      style={{ width: `${(theme.count / maxThemeCount) * 100}%` }}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Sentiment Breakdown */}
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-4">Sentiment Breakdown</h4>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                              <div className="text-sm font-medium text-green-900 mb-1">Positive</div>
                              <div className="text-2xl font-bold text-green-700">{question.positive.percentage}%</div>
                            </div>
                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                              <div className="text-sm font-medium text-gray-900 mb-1">Neutral</div>
                              <div className="text-2xl font-bold text-gray-700">{question.neutral.percentage}%</div>
                            </div>
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                              <div className="text-sm font-medium text-red-900 mb-1">Negative</div>
                              <div className="text-2xl font-bold text-red-700">{question.negative.percentage}%</div>
                            </div>
                          </div>
                        </div>

                        {/* Sample Responses */}
                        {question.sampleResponses && question.sampleResponses.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900 mb-4">Sample Responses</h4>
                            <div className="space-y-4">
                              {question.sampleResponses.map((response, index) => (
                                <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
                                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                    {response.respondentId}
                                  </div>
                                  <p className="text-sm text-gray-700">"{response.verbatim}"</p>
                                  <div>
                                    <h5 className="text-xs font-semibold text-gray-900 mb-2">Reasoning</h5>
                                    <p className="text-sm text-gray-600">{response.reasoning}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                            <button className="mt-4 text-sm text-primary hover:text-primary-dark font-medium flex items-center space-x-1">
                              <span>View all responses</span>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Theme Level Tab Content */}
          {activeTab === 'theme-level' && (
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Theme-Level Analysis</h2>
                <p className="text-sm text-gray-600">Comprehensive theme insights with mentions, sentiment, and response details.</p>
              </div>

              {/* Summary Statistics */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">Total Themes</h3>
                  <p className="text-2xl font-bold text-gray-900">{totalThemesCount}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">Total Mentions</h3>
                  <p className="text-2xl font-bold text-gray-900">{totalMentions.toLocaleString()}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">Avg Mentions per Theme</h3>
                  <p className="text-2xl font-bold text-gray-900">{Math.round(avgMentionsPerTheme)}</p>
                </div>
              </div>

              {/* Theme Table */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Theme Name</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Mentions</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Respondents</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">% of Total</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                          <div className="relative filter-dropdown">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                setIsThemeSentimentDropdownOpen(!isThemeSentimentDropdownOpen)
                              }}
                              className="flex items-center space-x-1 hover:text-gray-900"
                            >
                              <span>{themeSentimentFilter === 'all' ? 'All Sentiments' : themeSentimentFilter.charAt(0).toUpperCase() + themeSentimentFilter.slice(1)}</span>
                              <svg className={`w-4 h-4 text-gray-400 transition-transform ${isThemeSentimentDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                            {isThemeSentimentDropdownOpen && (
                              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[150px]" onClick={(e) => e.stopPropagation()}>
                                <button
                                  onClick={() => {
                                    setThemeSentimentFilter('all')
                                    setIsThemeSentimentDropdownOpen(false)
                                  }}
                                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${themeSentimentFilter === 'all' ? 'bg-gray-50 font-medium' : ''}`}
                                >
                                  All Sentiments
                                </button>
                                <button
                                  onClick={() => {
                                    setThemeSentimentFilter('positive')
                                    setIsThemeSentimentDropdownOpen(false)
                                  }}
                                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${themeSentimentFilter === 'positive' ? 'bg-gray-50 font-medium' : ''}`}
                                >
                                  Positive
                                </button>
                                <button
                                  onClick={() => {
                                    setThemeSentimentFilter('mixed')
                                    setIsThemeSentimentDropdownOpen(false)
                                  }}
                                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${themeSentimentFilter === 'mixed' ? 'bg-gray-50 font-medium' : ''}`}
                                >
                                  Mixed
                                </button>
                                <button
                                  onClick={() => {
                                    setThemeSentimentFilter('negative')
                                    setIsThemeSentimentDropdownOpen(false)
                                  }}
                                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${themeSentimentFilter === 'negative' ? 'bg-gray-50 font-medium' : ''}`}
                                >
                                  Negative
                                </button>
                              </div>
                            )}
                          </div>
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredThemes.map((theme) => {
                        const isExpanded = expandedThemes.has(theme.name)
                        const neutralPercentage = 100 - Math.round(theme.positive * 100) - Math.round(theme.negative * 100)
                        
                        return (
                          <>
                            <tr key={theme.name} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-3 px-4 text-sm font-medium text-gray-900">{theme.name}</td>
                              <td className="py-3 px-4 text-sm text-gray-700">{theme.mentions.toLocaleString()}</td>
                              <td className="py-3 px-4 text-sm text-gray-700">{theme.respondents?.toLocaleString() || '-'}</td>
                              <td className="py-3 px-4 text-sm text-gray-700">{theme.percentageOfTotal || 0}%</td>
                              <td className="py-3 px-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  theme.overallSentiment === 'positive'
                                    ? 'bg-green-100 text-green-800'
                                    : theme.overallSentiment === 'mixed'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {theme.overallSentiment ? theme.overallSentiment.charAt(0).toUpperCase() + theme.overallSentiment.slice(1) : '-'}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                <button
                                  onClick={() => {
                                    const newExpanded = new Set(expandedThemes)
                                    if (isExpanded) {
                                      newExpanded.delete(theme.name)
                                    } else {
                                      newExpanded.add(theme.name)
                                    }
                                    setExpandedThemes(newExpanded)
                                  }}
                                  className="text-sm text-primary hover:text-primary-dark font-medium flex items-center space-x-1"
                                >
                                  <span>{isExpanded ? 'Hide' : 'View'}</span>
                                  <svg
                                    className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </button>
                              </td>
                            </tr>
                            {isExpanded && (
                              <tr>
                                <td colSpan={6} className="px-6 py-6 bg-gray-50 border-b border-gray-200">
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
                                </td>
                              </tr>
                            )}
                          </>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default OverviewPage

