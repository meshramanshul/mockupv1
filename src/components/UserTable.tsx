import type { User } from '../types'

interface UserTableProps {
  users: User[]
}

const UserTable = ({ users }: UserTableProps) => {
  const getSentimentDot = (sentiment: 'positive' | 'neutral' | 'negative') => {
    const colors: Record<string, string> = {
      positive: 'bg-green-500',
      negative: 'bg-red-500',
      neutral: 'bg-gray-400',
    }
    return (
      <div className="flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${colors[sentiment] || colors.neutral}`}></div>
        <span className="text-sm capitalize text-gray-700">{sentiment}</span>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              User
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Q1 sentiment
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Q2 sentiment
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Q3 sentiment
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{user.name}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {getSentimentDot(user.q1Sentiment)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {getSentimentDot(user.q2Sentiment)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {getSentimentDot(user.q3Sentiment)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button className="text-primary hover:text-primary-dark">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserTable

