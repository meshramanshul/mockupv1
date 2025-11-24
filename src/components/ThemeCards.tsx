import type { ThemeData } from '../types'

interface ThemeCardsProps {
  themes: ThemeData[]
}

const ThemeCards = ({ themes }: ThemeCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {themes.map((theme, index) => (
        <div key={index} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{theme.name}</h3>
          <div className="mb-4">
            <div className="text-3xl font-bold text-gray-900 mb-2">{theme.mentions}</div>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <span className="text-primary font-medium">{Math.round(theme.positive * 100)}% +</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-red-500 font-medium">{Math.round(theme.negative * 100)}% -</span>
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-4">
            Appears across {theme.questions} questions
          </div>
          <button className="text-primary hover:text-primary-dark text-sm font-medium flex items-center space-x-1">
            <span>View Evidence</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}

export default ThemeCards

