import { Bordered, Flex, TextV2, BadgeV2 } from '@stagwell-marketing-cloud/smc-components'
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
    <Bordered
      borderRadius="x4"
      borderWidth="base"
      style={{
        padding: '16px',
        backgroundColor: 'white',
        transition: 'box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <Flex align="flex-start" gap="x3">
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: '#d1d5db',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <TextV2 variant="body2" style={{ color: '#4b5563', fontWeight: 600 }}>
            {session.name.split(' ')[0][0]}
          </TextV2>
        </div>
        <Flex direction="column" gap="x2" style={{ flex: 1, minWidth: 0 }}>
          <Flex align="center" justify="space-between" wrap="wrap" gap="x2">
            <Flex direction="column" gap="x1">
              <TextV2 variant="body2" style={{ fontWeight: 600 }}>
                {session.name}
              </TextV2>
              <BadgeV2
                label={session.type}
                variant="outlined"
                status={session.type === 'IDI' ? 'info' : 'neutral'}
              />
            </Flex>
          </Flex>
          <TextV2 variant="body3" style={{ color: '#6b7280' }}>
            {session.date} • {session.duration}
          </TextV2>
          <Flex align="center" gap="x2">
            <TextV2 variant="body3" style={{ color: '#4b5563' }}>
              {session.keyMoments} key moments
            </TextV2>
            <Flex gap="x1">
              {session.sentiment.positive > 0 && (
                <span style={{ fontSize: '14px' }}>{getSentimentEmoji('positive')}</span>
              )}
              {session.sentiment.neutral > 0 && (
                <span style={{ fontSize: '14px' }}>{getSentimentEmoji('neutral')}</span>
              )}
              {session.sentiment.negative > 0 && (
                <span style={{ fontSize: '14px' }}>{getSentimentEmoji('negative')}</span>
              )}
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Bordered>
  )
}

export default SessionCard

