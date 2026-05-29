import { Dashboard } from './components/Layout/Dashboard'

function App() {
  return (
    <Dashboard
      earth={<div className="flex items-center justify-center h-full text-sm opacity-30">[Earth Module]</div>}
      face={<div className="flex items-center justify-center h-full text-sm opacity-30">[Face Module]</div>}
      metrics={<div className="flex items-center justify-center h-full text-sm opacity-30">[Metrics Module]</div>}
      terminal={<div className="flex items-center justify-center h-full text-sm opacity-30">[Terminal Module]</div>}
    />
  )
}

export default App
