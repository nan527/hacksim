import { Canvas } from '@react-three/fiber'
import { Dashboard } from './components/Layout/Dashboard'
import { Globe } from './components/Earth/Globe'
import { Stars } from './components/Earth/Stars'
import { CityMarkers } from './components/Earth/CityMarkers'
import { AttackLines } from './components/Earth/AttackLines'
import { Terminal } from './components/Terminal/Terminal'

function EarthScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <Stars />
      <Globe />
      <CityMarkers />
      <AttackLines />
    </Canvas>
  )
}

function App() {
  return (
    <Dashboard
      earth={<EarthScene />}
      face={<div className="flex items-center justify-center h-full text-sm opacity-30">[Face Module]</div>}
      metrics={<div className="flex items-center justify-center h-full text-sm opacity-30">[Metrics Module]</div>}
      terminal={<Terminal />}
    />
  )
}

export default App
