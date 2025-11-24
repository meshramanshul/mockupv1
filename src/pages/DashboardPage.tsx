import { useState, ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import type { ResearchContext, ViewType } from '../types'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ThemeBarChart from '../components/ThemeBarChart'
import SessionCard from '../components/SessionCard'
import QuestionTable from '../components/QuestionTable'
import UserTable from '../components/UserTable'
import ThemeCards from '../components/ThemeCards'

const DashboardPage = () => {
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

  const handleViewChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setCurrentView(e.target.value as ViewType)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumbs */}
          <div className="mb-4">
            <Link to="/projects" className="text-gray-600 hover:text-gray-900 flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Projects</span>
              <span className="mx-2">/</span>
              <span>Study Name</span>
            </Link>
          </div>

          {/* Study Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Study Name</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setActiveTab('quant-oe')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'quant-oe'
                    ? 'bg-gray-200 text-gray-900'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Quant OEs
              </button>
              <button
                onClick={() => setActiveTab('qual-idi')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'qual-idi'
                    ? 'bg-gray-200 text-gray-900'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Qual IDIs/FGs
              </button>
              <div className="ml-auto">
                <button className="bg-primary text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-primary-dark transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  <span>Inductive themes</span>
                </button>
              </div>
            </div>
          </div>

          {/* Research Context Section */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Research Context</h2>
              {!isEditingContext && (
                <button
                  onClick={handleEditContext}
                  className="text-primary hover:text-primary-dark flex items-center space-x-1 text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <span>Edit context</span>
                </button>
              )}
            </div>
            {isEditingContext ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Objectives</label>
                  <textarea
                    value={editedContext.objectives}
                    onChange={(e) => setEditedContext({ ...editedContext, objectives: e.target.value })}
                    className="w-full border border-gray-300 rounded-md p-2"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Brand lexicon</label>
                  <textarea
                    value={editedContext.brandLexicon}
                    onChange={(e) => setEditedContext({ ...editedContext, brandLexicon: e.target.value })}
                    className="w-full border border-gray-300 rounded-md p-2"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hypotheses</label>
                  <textarea
                    value={editedContext.hypotheses}
                    onChange={(e) => setEditedContext({ ...editedContext, hypotheses: e.target.value })}
                    className="w-full border border-gray-300 rounded-md p-2"
                    rows={2}
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleSaveContext}
                    className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Objectives</h3>
                  <p className="text-sm text-gray-600">{researchContext.objectives}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Brand lexicon</h3>
                  <p className="text-sm text-gray-600">{researchContext.brandLexicon}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Hypotheses</h3>
                  <p className="text-sm text-gray-600">{researchContext.hypotheses}</p>
                </div>
              </div>
            )}
          </div>

          {/* Quant OEs Tab */}
          {activeTab === 'quant-oe' && (
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex space-x-4">
                  <button
                    onClick={() => setActiveTab('quant-oe')}
                    className="text-primary border-b-2 border-primary pb-2 font-medium"
                  >
                    Quant OEs
                  </button>
                  <button
                    onClick={() => setActiveTab('qual-idi')}
                    className="text-gray-600 hover:text-gray-900 pb-2"
                  >
                    Qual IDIs/FGs
                  </button>
                </div>
                <div className="text-sm text-gray-600">{totalResponses.toLocaleString()} responses</div>
              </div>
              <ThemeBarChart data={themeData.slice(0, 5)} />
              <div className="text-center mt-6">
                <button className="text-primary hover:text-primary-dark font-medium">
                  View All
                </button>
              </div>
            </div>
          )}

          {/* Qual IDIs/FGs Tab */}
          {activeTab === 'qual-idi' && (
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex space-x-4">
                  <button
                    onClick={() => setActiveTab('quant-oe')}
                    className="text-gray-600 hover:text-gray-900 pb-2"
                  >
                    Quant OEs
                  </button>
                  <button
                    onClick={() => setActiveTab('qual-idi')}
                    className="text-primary border-b-2 border-primary pb-2 font-medium"
                  >
                    Qual IDIs/FGs
                  </button>
                </div>
                <div className="text-sm text-gray-600">{totalSessions} sessions</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sessions.slice(0, 9).map((session) => (
                  <SessionCard key={session.id} session={session} />
                ))}
              </div>
              <div className="text-center mt-6">
                <button className="text-primary hover:text-primary-dark font-medium">
                  View All
                </button>
              </div>
            </div>
          )}

          {/* Questions/Users/Themes Section */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex space-x-6">
                <button
                  onClick={() => setActiveDataTab('questions')}
                  className={`pb-2 font-medium transition-colors ${
                    activeDataTab === 'questions'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Questions
                </button>
                <button
                  onClick={() => setActiveDataTab('users')}
                  className={`pb-2 font-medium transition-colors ${
                    activeDataTab === 'users'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Users
                </button>
                <button
                  onClick={() => setActiveDataTab('themes')}
                  className={`pb-2 font-medium transition-colors ${
                    activeDataTab === 'themes'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Themes
                </button>
              </div>
              <div className="relative">
                <select
                  value={currentView}
                  onChange={handleViewChange}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="aggregated">Aggregated</option>
                  <option value="user-centric">User-centric</option>
                  <option value="theme-based">Theme-based</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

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
                    <div className="text-center mt-6">
                      <button className="text-primary hover:text-primary-dark font-medium">
                        View All
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    Switch to "User-centric" view to see users
                  </div>
                )}
              </>
            )}

            {/* Themes View */}
            {activeDataTab === 'themes' && (
              <>
                {currentView === 'theme-based' ? (
                  <>
                    <ThemeCards themes={themeData} />
                    <div className="text-center mt-6">
                      <button className="text-primary hover:text-primary-dark font-medium">
                        View All
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    Switch to "Theme-based" view to see themes
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default DashboardPage

