import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { SideNavbarV2, Flex, ButtonV2, Icon } from '@stagwell-marketing-cloud/smc-components'
import type { ISideNavbarV2, INavItem, INavProps } from '@stagwell-marketing-cloud/smc-components'
import { useApp } from '../context/AppContext'
import { useSidebar } from '../context/SidebarContext'
import { useMemo } from 'react'

const Sidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { projectId, studyId } = useParams<{ projectId?: string; studyId?: string }>()
  const { projects, projectStudies } = useApp()
  const { isExpanded, toggleSidebar } = useSidebar()

  // Don't render sidebar on homepage
  if (location.pathname === '/') {
    return null
  }

  // Determine selected nav item based on current route
  const getSelectedNavItem = (): { itemKey?: string; subItemKey?: string } | null => {
    if (location.pathname === '/') {
      return { itemKey: 'home' }
    }
    if (projectId && studyId) {
      // Study is selected
      return { itemKey: `project-${projectId}`, subItemKey: `study-${studyId}` }
    }
    if (projectId) {
      // Project is selected (but no study)
      return { itemKey: `project-${projectId}` }
    }
    if (location.pathname === '/projects') {
      return { itemKey: 'projects' }
    }
    return null
  }

  // Build hierarchical navigation structure
  const topNavItems: INavItem[] = useMemo(() => {
    const items: INavItem[] = [
      {
        key: 'home',
        icon: 'home',
        title: 'Home',
        href: '/',
      },
      {
        key: 'projects',
        icon: 'folder1',
        title: 'Projects',
        href: '/projects',
        navItems: projects.map((project) => {
          const studies = projectStudies[project.id] || []
          return {
            key: `project-${project.id}`,
            title: project.name,
            href: `/projects/${project.id}`,
            navItems: studies.map((study) => ({
              key: `study-${study.id}`,
              title: study.name,
              href: `/projects/${project.id}/studies/${study.id}`,
            })),
          }
        }),
      },
    ]
    return items
  }, [projects, projectStudies])

  // Bottom section navigation items (actions)
  const bottomNavItems: INavItem[] = [
    {
      key: 'notifications',
      icon: 'notifications',
      title: 'Notifications',
    },
    {
      key: 'apps',
      icon: 'apps',
      title: 'Apps',
    },
    {
      key: 'profile',
      icon: 'person_outline',
      title: 'Profile',
    },
  ]

  // Custom renderLink to integrate with react-router-dom
  const renderLink: ISideNavbarV2['renderLink'] = ({
    className,
    children,
    onClick,
    href,
    navItem,
    navProps,
    'aria-label': ariaLabel,
  }) => {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault()
      if (onClick) {
        onClick()
      } else if (href) {
        navigate(href)
      }
    }

    return (
      <a
        className={className}
        href={href || '#'}
        onClick={handleClick}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    )
  }

  // Logo component that adapts to expanded/collapsed state
  const Logo = (navProps: INavProps) => (
    <Flex 
      direction="row" 
      align="center" 
      justify="space-between"
      gap="x3" 
      style={{ 
        padding: navProps.isExpanded ? '0 12px' : '0',
        width: '100%'
      }}
    >
      <Flex direction="row" align="center" gap="x3" style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            width: navProps.isExpanded ? '40px' : '32px',
            height: navProps.isExpanded ? '40px' : '32px',
            borderRadius: '8px',
            backgroundColor: '#22c55e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: navProps.isExpanded ? '18px' : '14px',
            transition: 'all 0.2s ease',
            flexShrink: 0,
          }}
        >
          T
        </div>
        {navProps.isExpanded && (
          <Flex direction="column" style={{ overflow: 'hidden', flex: 1, minWidth: 0 }}>
            <span style={{ 
              fontWeight: 700, 
              fontSize: '16px',
              lineHeight: '1.2',
              color: 'var(--global-content-color-primary-enabled)',
            }}>
              Thematic
            </span>
            <span style={{ 
              fontWeight: 500, 
              fontSize: '12px',
              lineHeight: '1.2',
              color: 'var(--global-content-color-secondary-enabled)',
            }}>
              Clustering & Analysis
            </span>
          </Flex>
        )}
      </Flex>
      {navProps.isExpanded && (
        <ButtonV2
          variant="ghost"
          size="small"
          startIcon="chevron_left"
          aria-label="Collapse sidebar"
          onClick={toggleSidebar}
          style={{
            flexShrink: 0,
            minWidth: '32px',
            padding: '4px',
          }}
        />
      )}
    </Flex>
  )

  // Custom content for toggle button when collapsed
  const CustomContent = (navProps: INavProps) => {
    if (navProps.isExpanded) {
      return null
    }
    return (
      <Flex 
        direction="row" 
        align="center" 
        justify="center"
        style={{ 
          padding: '8px',
          marginTop: '8px'
        }}
      >
        <ButtonV2
          variant="ghost"
          size="small"
          startIcon="chevron_right"
          aria-label="Expand sidebar"
          onClick={toggleSidebar}
          style={{
            minWidth: '32px',
            padding: '4px',
          }}
        />
      </Flex>
    )
  }

  return (
    <SideNavbarV2
      isExpanded={isExpanded}
      expandedSize="16rem"
      collapsedSize="4rem"
      variant="default"
      selectedNavItem={getSelectedNavItem()}
      renderLink={renderLink}
      topSection={{
        logo: Logo,
        navItems: topNavItems,
        customContent: CustomContent,
      }}
      bottomSection={{
        navItems: bottomNavItems,
      }}
      onNavItemSelect={(selected) => {
        if (selected.itemKey === 'home') {
          navigate('/')
        } else if (selected.itemKey === 'projects') {
          navigate('/projects')
        } else if (selected.itemKey?.startsWith('project-')) {
          const projectId = selected.itemKey.replace('project-', '')
          navigate(`/projects/${projectId}`)
        } else if (selected.subItemKey?.startsWith('study-')) {
          const studyId = selected.subItemKey.replace('study-', '')
          const projectId = selected.itemKey?.replace('project-', '')
          if (projectId) {
            navigate(`/projects/${projectId}/studies/${studyId}`)
          }
        }
      }}
    />
  )
}

export default Sidebar

