import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { SidebarProvider } from './context/SidebarContext'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import UploadPage from './pages/UploadPage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailsPage from './pages/ProjectDetailsPage'
import OverviewPage from './pages/OverviewPage'
import StudyTypeSelectionPage from './pages/StudyTypeSelectionPage'
import StudyUploadPage from './pages/StudyUploadPage'
import CodeframeReviewPage from './pages/CodeframeReviewPage'

function App() {
  return (
    <AppProvider>
      <SidebarProvider>
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/upload" element={<Layout><UploadPage /></Layout>} />
            <Route path="/projects" element={<Layout><ProjectsPage /></Layout>} />
            <Route path="/projects/:projectId" element={<Layout><ProjectDetailsPage /></Layout>} />
            <Route path="/projects/:projectId/studies/new" element={<Layout><StudyTypeSelectionPage /></Layout>} />
            <Route path="/projects/:projectId/studies/new/upload" element={<Layout><StudyUploadPage /></Layout>} />
            <Route path="/projects/:projectId/studies/:studyId/codeframe-review" element={<Layout><CodeframeReviewPage /></Layout>} />
            <Route path="/projects/:projectId/studies/:studyId" element={<Layout><OverviewPage /></Layout>} />
          </Routes>
        </Router>
      </SidebarProvider>
    </AppProvider>
  )
}

export default App

