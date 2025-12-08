import { TableV2, TableV2Row, TableV2Header, TableV2Cell, ButtonV2, Icon, BadgeV2 } from '@stagwell-marketing-cloud/smc-components'
import type { User } from '../types'

interface UserTableProps {
  users: User[]
}

const UserTable = ({ users }: UserTableProps) => {
  const getSentimentBadge = (sentiment: 'positive' | 'neutral' | 'negative') => {
    const statusMap: Record<string, 'success' | 'warning' | 'danger'> = {
      positive: 'success',
      neutral: 'warning',
      negative: 'danger',
    }
    return (
      <BadgeV2
        label={sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
        status={statusMap[sentiment] || 'warning'}
      />
    )
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <TableV2>
        <thead>
          <TableV2Row header>
            <TableV2Header>User</TableV2Header>
            <TableV2Header>Q1 sentiment</TableV2Header>
            <TableV2Header>Q2 sentiment</TableV2Header>
            <TableV2Header>Q3 sentiment</TableV2Header>
            <TableV2Header></TableV2Header>
          </TableV2Row>
        </thead>
        <tbody>
          {users.map((user) => (
            <TableV2Row key={user.id}>
              <TableV2Cell>
                <div style={{ fontSize: '14px', fontWeight: 500 }}>{user.name}</div>
              </TableV2Cell>
              <TableV2Cell>
                {getSentimentBadge(user.q1Sentiment)}
              </TableV2Cell>
              <TableV2Cell>
                {getSentimentBadge(user.q2Sentiment)}
              </TableV2Cell>
              <TableV2Cell>
                {getSentimentBadge(user.q3Sentiment)}
              </TableV2Cell>
              <TableV2Cell>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <ButtonV2
                    variant="tertiary"
                    size="small"
                    aria-label="View user details"
                    onClick={() => {
                      // Handle view details
                    }}
                  >
                    <Icon name="arrow_forward" />
                  </ButtonV2>
                </div>
              </TableV2Cell>
            </TableV2Row>
          ))}
        </tbody>
      </TableV2>
    </div>
  )
}

export default UserTable

