import { Canvas } from '@react-three/fiber'
import { Dashboard } from './components/Layout/Dashboard'
import { Globe } from './components/Earth/Globe'
import { Stars } from './components/Earth/Stars'
import { CityMarkers } from './components/Earth/CityMarkers'
import { AttackLines } from './components/Earth/AttackLines'
import { Terminal } from './components/Terminal/Terminal'
import { MetricsPanel } from './components/Metrics/MetricsPanel'
import { NetworkGraph } from './components/Metrics/NetworkGraph'
import { WaveformChart } from './components/Metrics/WaveformChart'
import { FaceCanvas } from './components/FaceMask/FaceCanvas'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { useMediaPipeHands } from './hooks/useMediaPipeHands'
import { useSpeechRecognition } from './hooks/useSpeechRecognition'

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
  useKeyboardShortcuts()
  useMediaPipeHands()
  useSpeechRecognition()

  return (
    <Dashboard
      earth={<EarthScene />}
      face={<FaceCanvas />}
      metrics={
        <div className="h-full flex flex-col">
          <div className="flex-1">
            <MetricsPanel />
          </div>
          <div className="h-[100px]">
            <WaveformChart />
          </div>
        </div>
      }
      terminal={<Terminal />}
    />
  )
}

export default App
