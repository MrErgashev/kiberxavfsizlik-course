import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ProgressProvider } from './context/ProgressContext'
import AppLayout from './components/layout/AppLayout'
import LessonPage from './components/lesson/LessonPage'
import GlossaryPage from './components/glossary/GlossaryPage'
import SearchResults from './components/search/SearchResults'
import SimulationsPage from './components/simulations/SimulationsPage'
import TimelineIncident from './components/simulations/TimelineIncident'
import LoginAbuse from './components/simulations/LoginAbuse'
import RiskMatrix from './components/simulations/RiskMatrix'
import ArchitectureChallenge from './components/simulations/ArchitectureChallenge'
import MiniLab from './components/simulations/MiniLab'

export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate to="/lesson/lesson-01" replace />} />
            <Route path="/lesson/:lessonId" element={<LessonPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/simulations" element={<SimulationsPage />} />
            <Route path="/simulations/timeline" element={<TimelineIncident />} />
            <Route path="/simulations/login-abuse" element={<LoginAbuse />} />
            <Route path="/simulations/risk-matrix" element={<RiskMatrix />} />
            <Route path="/simulations/architecture" element={<ArchitectureChallenge />} />
            <Route path="/simulations/mini-lab" element={<MiniLab />} />
            <Route path="*" element={<Navigate to="/lesson/lesson-01" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </ProgressProvider>
  )
}
