// Type definitions for the application

export interface ResearchContext {
  objectives: string
  brandLexicon: string
  hypotheses: string
}

export interface ThemeData {
  name: string
  mentions: number
  positive: number
  negative: number
  questions: number
  respondents?: number
  percentageOfTotal?: number
  overallSentiment?: 'positive' | 'negative' | 'mixed'
  sampleResponses?: Array<{
    respondentId: string
    verbatim: string
    sentiment: 'positive' | 'neutral' | 'negative'
  }>
}

export interface Question {
  id: number
  question: string
  responses: number
  positive: {
    percentage: number
    count: number
  }
  neutral: {
    percentage: number
    count: number
  }
  negative: {
    percentage: number
    count: number
  }
  topTheme: string
  themeDistribution?: Array<{
    theme: string
    count: number
    percentage: number
  }>
  sampleResponses?: Array<{
    respondentId: string
    verbatim: string
    reasoning: string
  }>
}

export interface User {
  id: number
  name: string
  q1Sentiment: 'positive' | 'neutral' | 'negative'
  q2Sentiment: 'positive' | 'neutral' | 'negative'
  q3Sentiment: 'positive' | 'neutral' | 'negative'
}

export interface Respondent {
  id: string
  gender: 'Male' | 'Female' | 'Other'
  age: number
  location: 'Urban' | 'Suburban' | 'Rural'
  responses: number
  theme: string
  sentiment: 'positive' | 'neutral' | 'negative'
  responseDetails?: Array<{
    questionId: number
    text: string
    theme: string
    sentiment: 'positive' | 'neutral' | 'negative'
  }>
}

export interface Session {
  id: number
  name: string
  type: 'IDI' | 'FG'
  date: string
  duration: string
  keyMoments: number
  sentiment: {
    positive: number
    neutral: number
    negative: number
  }
}

export type ViewType = 'aggregated' | 'user-centric' | 'theme-based'
export type ActiveTab = 'quant-oe' | 'qual-idi'
export type ActiveDataTab = 'questions' | 'users' | 'themes'

export interface Project {
  id: string
  name: string
  description: string
  createdAt: string
  updatedAt: string
  studyCount: number
}

export interface ProjectStudy {
  id: string
  name: string
  description: string
  type: 'quantitative' | 'qualitative'
  updatedAt: string
}

export interface AppContextType {
  researchContext: ResearchContext
  themeData: ThemeData[]
  questions: Question[]
  users: User[]
  sessions: Session[]
  totalResponses: number
  totalSessions: number
  currentView: ViewType
  setCurrentView: (view: ViewType) => void
  activeTab: ActiveTab
  setActiveTab: (tab: ActiveTab) => void
  activeDataTab: ActiveDataTab
  setActiveDataTab: (tab: ActiveDataTab) => void
  updateResearchContext: (updates: Partial<ResearchContext>) => void
  projects: Project[]
  createProject: (name: string, description: string) => Project
  projectStudies: Record<string, ProjectStudy[]>
  createStudy: (projectId: string, name: string, description: string, type: 'quantitative' | 'qualitative') => ProjectStudy
}

