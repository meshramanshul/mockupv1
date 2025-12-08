import { TableV2, TableV2Row, TableV2Header, TableV2Cell, ButtonV2, Icon, BadgeV2 } from '@stagwell-marketing-cloud/smc-components'
import type { Question } from '../types'

interface QuestionTableProps {
  questions: Question[]
}

const QuestionTable = ({ questions }: QuestionTableProps) => {
  return (
    <div style={{ overflowX: 'auto' }}>
      <TableV2>
        <thead>
          <TableV2Row header>
            <TableV2Header>Questions</TableV2Header>
            <TableV2Header># Responses</TableV2Header>
            <TableV2Header>Positive</TableV2Header>
            <TableV2Header>Neutral</TableV2Header>
            <TableV2Header>Negative</TableV2Header>
            <TableV2Header>Top theme</TableV2Header>
            <TableV2Header></TableV2Header>
          </TableV2Row>
        </thead>
        <tbody>
          {questions.map((question) => (
            <TableV2Row key={question.id}>
              <TableV2Cell>
                <div style={{ fontSize: '14px', fontWeight: 500 }}>{question.question}</div>
              </TableV2Cell>
              <TableV2Cell>
                <div style={{ fontSize: '14px' }}>{question.responses}</div>
              </TableV2Cell>
              <TableV2Cell>
                <div style={{ fontSize: '14px' }}>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
                    {question.positive.percentage}%
                  </span>
                  <span style={{ color: '#6b7280', marginLeft: '4px' }}>
                    ({question.positive.count})
                  </span>
                </div>
              </TableV2Cell>
              <TableV2Cell>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>
                  {question.neutral.percentage}% ({question.neutral.count})
                </div>
              </TableV2Cell>
              <TableV2Cell>
                <div style={{ fontSize: '14px' }}>
                  <span style={{ color: '#ef4444', fontWeight: 500 }}>
                    {question.negative.percentage}%
                  </span>
                  <span style={{ color: '#6b7280', marginLeft: '4px' }}>
                    ({question.negative.count})
                  </span>
                </div>
              </TableV2Cell>
              <TableV2Cell>
                <BadgeV2 label={question.topTheme} variant="outlined" />
              </TableV2Cell>
              <TableV2Cell>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <ButtonV2
                    variant="tertiary"
                    size="small"
                    aria-label="View question details"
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

export default QuestionTable

