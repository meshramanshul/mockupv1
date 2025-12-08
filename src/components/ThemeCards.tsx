import { Bordered, TextV2, ButtonV2, Icon, Flex } from '@stagwell-marketing-cloud/smc-components'
import type { ThemeData } from '../types'

interface ThemeCardsProps {
  themes: ThemeData[]
}

const ThemeCards = ({ themes }: ThemeCardsProps) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
      {themes.map((theme, index) => (
        <Bordered
          key={index}
          borderRadius="x4"
          borderWidth="base"
          style={{
            padding: '24px',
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
          <Flex direction="column" gap="x4">
            <TextV2 variant="heading3" style={{ fontWeight: 600 }}>
              {theme.name}
            </TextV2>
            <Flex direction="column" gap="x2">
              <TextV2 variant="display3" style={{ fontWeight: 700 }}>
                {theme.mentions}
              </TextV2>
              <Flex align="center" gap="x4">
                <TextV2 variant="body2" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
                  {Math.round(theme.positive * 100)}% +
                </TextV2>
                <TextV2 variant="body2" style={{ color: '#ef4444', fontWeight: 500 }}>
                  {Math.round(theme.negative * 100)}% -
                </TextV2>
              </Flex>
            </Flex>
            <TextV2 variant="body2" style={{ color: '#4b5563' }}>
              Appears across {theme.questions} questions
            </TextV2>
            <ButtonV2
              variant="tertiary"
              size="small"
              onClick={() => {
                // Handle view evidence
              }}
            >
              View Evidence
              <Icon name="arrow_forward" />
            </ButtonV2>
          </Flex>
        </Bordered>
      ))}
    </div>
  )
}

export default ThemeCards

