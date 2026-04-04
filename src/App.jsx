import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import HRDashboard from './pages/HRDashboard'
import CandidateDashboard from './pages/CandidateDashboard'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hr" element={<HRDashboard />} />
          <Route path="/candidate" element={<CandidateDashboard />} />
        </Routes>
      </main>
    </div>
  )
}
