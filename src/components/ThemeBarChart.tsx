import type { ThemeData } from '../types'

interface ThemeBarChartProps {
  data: ThemeData[]
}

const ThemeBarChart = ({ data }: ThemeBarChartProps) => {
  const maxMentions = Math.max(...data.map(t => t.mentions))

  return (
    <div className="w-full space-y-3">
      {data.map((theme, index) => {
        const positiveCount = Math.round(theme.mentions * theme.positive)
        const negativeCount = Math.round(theme.mentions * theme.negative)
        const neutralCount = theme.mentions - positiveCount - negativeCount
        const positiveWidth = (positiveCount / maxMentions) * 100
        const negativeWidth = (negativeCount / maxMentions) * 100
        const neutralWidth = (neutralCount / maxMentions) * 100
        
        return (
          <div key={index} className="flex items-center space-x-4">
            <div className="w-40 text-sm font-medium text-gray-700">{theme.name}</div>
            <div className="flex-1 relative">
              <div className="flex h-6 rounded overflow-hidden">
                {positiveCount > 0 && (
                  <div
                    className="bg-primary"
                    style={{ width: `${positiveWidth}%` }}
                  />
                )}
                {negativeCount > 0 && (
                  <div
                    className="bg-red-500"
                    style={{ width: `${negativeWidth}%` }}
                  />
                )}
                {neutralCount > 0 && (
                  <div
                    className="bg-gray-300"
                    style={{ width: `${neutralWidth}%` }}
                  />
                )}
              </div>
            </div>
            <div className="w-28 text-sm text-gray-600 text-right">{theme.mentions} mentions</div>
          </div>
        )
      })}
    </div>
  )
}

export default ThemeBarChart

