import { createContext, useContext, useState, type ReactNode } from 'react'
import { mockResearchContext, mockThemeData, mockQuestions, mockUsers, mockSessions, totalResponses, totalSessions, mockProjects, projectStudies as initialProjectStudies } from '../data/mockData'
import type { AppContextType, ViewType, ActiveTab, ActiveDataTab, ResearchContext, Project, ProjectStudy } from '../types'

const AppContext = createContext<AppContextType | undefined>(undefined)

export const useApp = (): AppContextType => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

interface AppProviderProps {
  children: ReactNode
}

export const AppProvider = ({ children }: AppProviderProps) => {
  const [researchContext, setResearchContext] = useState<ResearchContext>(mockResearchContext)
  const [themeData] = useState(mockThemeData)
  const [questions] = useState(mockQuestions)
  const [users] = useState(mockUsers)
  const [sessions] = useState(mockSessions)
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [projectStudies, setProjectStudies] = useState<Record<string, ProjectStudy[]>>(initialProjectStudies)
  const [currentView, setCurrentView] = useState<ViewType>('aggregated')
  const [activeTab, setActiveTab] = useState<ActiveTab>('quant-oe')
  const [activeDataTab, setActiveDataTab] = useState<ActiveDataTab>('questions')

  const updateResearchContext = (updates: Partial<ResearchContext>) => {
    setResearchContext(prev => ({ ...prev, ...updates }))
  }

  const createProject = (name: string, description: string): Project => {
    const now = new Date().toISOString().split('T')[0]
    const newProject: Project = {
      id: String(Date.now()),
      name,
      description,
      createdAt: now,
      updatedAt: now,
      studyCount: 0,
    }
    setProjects(prev => [newProject, ...prev])
    return newProject
  }

  const createStudy = (projectId: string, name: string, description: string, type: 'quantitative' | 'qualitative'): ProjectStudy => {
    const now = new Date().toISOString().split('T')[0]
    const studyId = `${projectId}-${Date.now()}`
    const newStudy: ProjectStudy = {
      id: studyId,
      name,
      description,
      type,
      updatedAt: now,
    }
    
    setProjectStudies(prev => {
      const currentStudies = prev[projectId] || []
      return {
        ...prev,
        [projectId]: [...currentStudies, newStudy],
      }
    })

    // Update project study count
    setProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { ...project, studyCount: (project.studyCount || 0) + 1, updatedAt: now }
        : project
    ))

    return newStudy
  }

  return (
    <AppContext.Provider
      value={{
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
        projects,
        createProject,
        projectStudies,
        createStudy,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

