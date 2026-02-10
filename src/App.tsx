import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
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
import IncidentOverview from './components/incident/IncidentOverview'
import IncidentTimeline from './components/incident/IncidentTimeline'
import IncidentHowItHappens from './components/incident/IncidentHowItHappens'
import IncidentLeadership from './components/incident/IncidentLeadership'
import SimLogs from './components/incident/SimLogs'
import SimExport from './components/incident/SimExport'
import IncidentQuiz from './components/incident/IncidentQuiz'

export default function App() {
  return (
    <ThemeProvider>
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
              <Route path="/incident-uz/overview" element={<IncidentOverview />} />
              <Route path="/incident-uz/timeline" element={<IncidentTimeline />} />
              <Route path="/incident-uz/how-it-happens" element={<IncidentHowItHappens />} />
              <Route path="/incident-uz/leadership" element={<IncidentLeadership />} />
              <Route path="/incident-uz/sim-logs" element={<SimLogs />} />
              <Route path="/incident-uz/sim-export" element={<SimExport />} />
              <Route path="/incident-uz/quiz" element={<IncidentQuiz />} />
              <Route path="*" element={<Navigate to="/lesson/lesson-01" replace />} />
            </Route>
          </Routes>
        </HashRouter>
      </ProgressProvider>
    </ThemeProvider>
  )
}
