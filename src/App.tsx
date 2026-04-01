import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { CommunicationPage } from './pages/CommunicationPage'
import { DashboardPage } from './pages/DashboardPage'
import { MembersPage } from './pages/MembersPage'
import { StoryPointsPage } from './pages/StoryPointsPage'
import { WorkloadPage } from './pages/WorkloadPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<DashboardPage />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/communication" element={<CommunicationPage />} />
          <Route path="/story-points" element={<StoryPointsPage />} />
          <Route path="/workload" element={<WorkloadPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
