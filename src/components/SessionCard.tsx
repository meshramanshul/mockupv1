import type { Session } from '../types'

interface SessionCardProps {
  session: Session
}

const SessionCard = ({ session }: SessionCardProps) => {
  const getSentimentEmoji = (type: 'positive' | 'neutral' | 'negative'): string => {
    if (type === 'positive') return '😊'
    if (type === 'negative') return '😞'
    return '😐'
  }

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start space-x-3">
        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
          <span className="text-gray-600 font-semibold text-sm">
            {session.name.split(' ')[0][0]}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">{session.name}</h3>
              <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                session.type === 'IDI' 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-purple-100 text-purple-800'
              }`}>
                {session.type}
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-500 mb-2">
            {session.date} • {session.duration}
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-600">{session.keyMoments} key moments</span>
            <div className="flex space-x-1">
              {session.sentiment.positive > 0 && (
                <span className="text-sm">{getSentimentEmoji('positive')}</span>
              )}
              {session.sentiment.neutral > 0 && (
                <span className="text-sm">{getSentimentEmoji('neutral')}</span>
              )}
              {session.sentiment.negative > 0 && (
                <span className="text-sm">{getSentimentEmoji('negative')}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SessionCard

