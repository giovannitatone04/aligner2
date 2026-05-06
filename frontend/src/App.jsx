import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import Analysis from './pages/Analysis'

export default function App() {
  const [page, setPage] = useState('dashboard')

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#020617', color: 'white' }}>
      <div style={{ width: 250, background: '#020617', padding: 20 }}>
        <h2>Aligner AI</h2>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <br/>
        <button onClick={() => setPage('analysis')}>Analysis</button>
      </div>

      <div style={{ flex: 1, padding: 20 }}>
        {page === 'dashboard' && <Dashboard />}
        {page === 'analysis' && <Analysis />}
      </div>
    </div>
  )
}