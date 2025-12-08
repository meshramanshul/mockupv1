import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ButtonV2, Icon, InputV2, SelectV2 } from '@stagwell-marketing-cloud/smc-components'
import { useApp } from '../context/AppContext'

type SortOption = { value: 'recent' | 'name'; label: string }

const ProjectsPage = () => {
  const { projects } = useApp()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [sortBy, setSortBy] = useState<'recent' | 'name'>('recent')

  const sortOptions: SortOption[] = [
    { value: 'recent', label: 'Sort by Recent' },
    { value: 'name', label: 'Sort by Name' }
  ]

  const selectedSortOption = sortOptions.find(opt => opt.value === sortBy) || sortOptions[0]

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let filtered = [...projects]

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(project =>
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'recent':
        default:
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      }
    })

    return filtered
  }, [searchQuery, sortBy])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
                <p className="text-gray-600 mt-2">Manage and analyze your research projects</p>
              </div>
              <ButtonV2
                variant="primary"
                size="medium"
                onClick={() => navigate('/upload')}
              >
                <Icon name="add" />
                New Project
              </ButtonV2>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              {/* Search Bar */}
              <div className="flex-1">
                <InputV2
                  type="text"
                  placeholder="Search projects by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  startIcon="search1"
                  size="medium"
                />
              </div>

              {/* Sort By */}
              <div className="sm:w-48">
                <SelectV2<SortOption>
                  value={selectedSortOption}
                  onChange={(option) => {
                    const selected = Array.isArray(option) ? option[0] : option
                    if (selected) {
                      setSortBy(selected.value)
                    }
                  }}
                  options={sortOptions}
                  placeholder="Sort by..."
                  size="medium"
                />
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="rounded-2xl border border-gray-200 bg-white hover:border-primary/40 hover:shadow-lg transition-all duration-200 overflow-hidden group hover:-translate-y-0.5"
                >
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary transition-colors">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-sm text-gray-600 line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600 pt-2">
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M3 12h18M3 17h18" />
                        </svg>
                        <span>{project.studyCount} {project.studyCount === 1 ? 'study' : 'studies'}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10m-11 9h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v11a2 2 0 002 2z" />
                        </svg>
                        <span>{formatDate(project.updatedAt)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No projects found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchQuery ? 'Try adjusting your search or filters' : 'Get started by creating a new project'}
              </p>
              {!searchQuery && (
                <div className="mt-6">
                  <Link
                    to="/upload"
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Project
                  </Link>
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  )
}

export default ProjectsPage

