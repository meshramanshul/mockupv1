import { Link, useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useApp } from '../context/AppContext'

const ProjectDetailsPage = () => {
  const { projectId } = useParams<{ projectId: string }>()
  const navigate = useNavigate()
  const { projects, projectStudies } = useApp()

  const project = projects.find(p => p.id === projectId)
  const studies = projectId ? projectStudies[projectId] ?? [] : []

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow flex items-center justify-center text-gray-600">
          Project not found.
        </main>
        <Footer />
      </div>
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

  const getBadgeClasses = (type: 'quantitative' | 'qualitative') => {
    return type === 'quantitative'
      ? 'bg-blue-50 text-primary'
      : 'bg-emerald-50 text-emerald-600'
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
          <button
            onClick={() => navigate('/projects')}
            className="text-sm text-gray-600 hover:text-gray-900 flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Projects</span>
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
              <p className="text-gray-600 mt-3 max-w-3xl">{project.description}</p>
            </div>
            <Link
              to={`/projects/${project.id}/studies/new`}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors shadow-sm"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Study
            </Link>
          </div>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Studies</h2>
              <span className="text-sm text-gray-500">{studies.length} total</span>
            </div>

            {studies.length === 0 ? (
              <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-8 text-center text-gray-500">
                No studies yet. Create your first study to get started.
              </div>
            ) : (
              <div className="space-y-4">
                {studies.map((study) => (
                  <button
                    key={study.id}
                    onClick={() => navigate(`/projects/${project.id}/studies/${study.id}`)}
                    className="w-full text-left bg-white rounded-2xl border border-gray-200 hover:border-primary/40 hover:shadow-md transition-all p-5 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <p className="text-lg font-semibold text-primary">{study.name}</p>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getBadgeClasses(study.type)}`}>
                          {study.type === 'quantitative' ? 'Quantitative' : 'Qualitative'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{study.description}</p>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10m-11 9h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v11a2 2 0 002 2z" />
                      </svg>
                      <span className="text-sm font-medium">{formatDate(study.updatedAt)}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ProjectDetailsPage

