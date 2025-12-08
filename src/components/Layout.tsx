import { useLocation } from 'react-router-dom'
import { Flex } from '@stagwell-marketing-cloud/smc-components'
import { useSidebar } from '../context/SidebarContext'
import Sidebar from './Sidebar'
import Footer from './Footer'

interface LayoutProps {
  children: React.ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  // Don't render sidebar on homepage
  if (isHomePage) {
    return (
      <Flex direction="column" style={{ minHeight: '100vh', width: '100%' }}>
        <Flex direction="column" flex="1" style={{ width: '100%' }}>
          {children}
        </Flex>
        <Footer />
      </Flex>
    )
  }

  // Only use sidebar context when not on homepage
  const { isExpanded: isSidebarExpanded } = useSidebar()

  // Sidebar is absolutely positioned, so we need a relative container
  // and the main content needs margin-left to account for sidebar width
  const sidebarWidth = isSidebarExpanded ? '16rem' : '4rem'

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%' }}>
      <Sidebar />
      <Flex 
        direction="column" 
        style={{ 
          marginLeft: sidebarWidth,
          minHeight: '100vh',
          backgroundColor: '#f9fafb',
          transition: 'margin-left 0.5s ease-in-out', // Match sidebar transition
        }}
      >
        <Flex direction="column" flex="1" style={{ width: '100%' }}>
          {children}
        </Flex>
      </Flex>
    </div>
  )
}

export default Layout

