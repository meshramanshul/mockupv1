import { useNavigate } from 'react-router-dom'
import { TopNavbarV2, ButtonV2, Flex } from '@stagwell-marketing-cloud/smc-components'

// Define the link type to match SMC Components API
type NavLink = {
  key: string
  href: string
  children: React.ReactNode
}

const Header = () => {
  const navigate = useNavigate()

  // Create navigation links
  const links: NavLink[] = [
    {
      key: 'home',
      href: '/',
      children: 'Home',
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault()
        navigate('/')
      },
    },
    {
      key: 'projects',
      href: '/projects',
      children: 'Projects',
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault()
        navigate('/projects')
      },
    },
  ] as any // Type assertion needed due to strict type checking

  // Custom renderLink to integrate with react-router-dom
  // Note: children might come from args or props
  const renderLink = ({ href, className, args, ...props }: any) => {
    // Get children from the link definition
    const linkChildren = links.find(link => link.href === href)?.children
    
    return (
      <a
        {...props}
        className={className}
        href={href}
        onClick={(e) => {
          e.preventDefault()
          navigate(href as string)
        }}
      >
        {linkChildren || args?.children || props.children}
      </a>
    )
  }

  // Right-side action buttons (notifications, apps, profile)
  const rightActions = (
    <Flex direction="row" align="center" gap="x2">
      <ButtonV2
        variant="tertiary"
        size="small"
        startIcon="notifications"
        aria-label="Notifications"
        onClick={() => {
          console.log('Notifications clicked')
        }}
      />
      <ButtonV2
        variant="tertiary"
        size="small"
        startIcon="apps"
        aria-label="Apps"
        onClick={() => {
          console.log('Apps clicked')
        }}
      />
      <ButtonV2
        variant="tertiary"
        size="small"
        startIcon="person_outline"
        aria-label="User profile"
        onClick={() => {
          console.log('User profile clicked')
        }}
      />
    </Flex>
  )

  return (
    <TopNavbarV2
      logo={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '4px',
              backgroundColor: '#22c55e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '14px',
            }}
          >
            T
          </div>
          <span style={{ fontWeight: 600, fontSize: '16px' }}>
            Thematic Clustering & Sentiment Analysis
          </span>
        </div>
      }
      logoMobile={
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '4px',
            backgroundColor: '#22c55e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '14px',
          }}
        >
          T
        </div>
      }
      links={links}
      renderLink={renderLink}
      sticky={true}
      endSlot={rightActions}
    />
  )
}

export default Header

