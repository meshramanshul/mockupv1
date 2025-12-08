import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

interface SidebarContextType {
  isExpanded: boolean
  setIsExpanded: (expanded: boolean) => void
  toggleSidebar: () => void
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export const useSidebar = (): SidebarContextType => {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error('useSidebar must be used within SidebarProvider')
  }
  return context
}

interface SidebarProviderProps {
  children: ReactNode
}

export const SidebarProvider = ({ children }: SidebarProviderProps) => {
  // Load sidebar state from localStorage, default to expanded
  const [isExpanded, setIsExpanded] = useState<boolean>(() => {
    const saved = localStorage.getItem('sidebarExpanded')
    return saved !== null ? saved === 'true' : true // Default to expanded
  })

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('sidebarExpanded', String(isExpanded))
  }, [isExpanded])

  const toggleSidebar = () => {
    setIsExpanded(prev => !prev)
  }

  return (
    <SidebarContext.Provider
      value={{
        isExpanded,
        setIsExpanded,
        toggleSidebar,
      }}
    >
      {children}
    </SidebarContext.Provider>
  )
}

