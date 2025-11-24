import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import LandingPage from './pages/LandingPage'
import UploadPage from './pages/UploadPage'
import ProjectsPage from './pages/ProjectsPage'
import DashboardPage from './pages/DashboardPage'
import ProjectDetailsPage from './pages/ProjectDetailsPage'
import OverviewPage from './pages/OverviewPage'
import StudyTypeSelectionPage from './pages/StudyTypeSelectionPage'
import StudyUploadPage from './pages/StudyUploadPage'

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="/projects/:projectId/studies/new" element={<StudyTypeSelectionPage />} />
          <Route path="/projects/:projectId/studies/new/upload" element={<StudyUploadPage />} />
          <Route path="/projects/:projectId/studies/:studyId" element={<OverviewPage />} />
        </Routes>
      </Router>
    </AppProvider>
  )
}

export default App

