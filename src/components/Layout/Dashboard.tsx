import { ReactNode, useState, useEffect } from 'react'
import { CodeRain } from './CodeRain'
import { GestureFeedback } from './GestureFeedback'
import { useHackSimStore } from '../../store/useHackSimStore'

interface DashboardProps {
  earth: ReactNode
  face: ReactNode
  metrics: ReactNode
  terminal: ReactNode
}

function ControlBar() {
  const { voiceEnabled, gestureEnabled, toggleVoice, toggleGesture } = useHackSimStore()

  return (
    <div className="flex items-center gap-3 px-3 py-1.5 text-[10px]">
      <span className="opacity-40 font-mono">CONTROLS:</span>
      <button
        onClick={toggleGesture}
        className={`px-3 py-1 rounded border transition-all duration-200 font-mono ${
          gestureEnabled
            ? 'border-[#00e5ff] bg-[#00e5ff22] text-[#00e5ff] shadow-[0_0_10px_#00e5ff44]'
            : 'border-[#00ff4133] text-[#00ff4166] hover:border-[#00ff4166] hover:shadow-[0_0_5px_#00ff4122]'
        }`}
      >
        {gestureEnabled ? '🖐 手势控制: 开' : '🖐 手势控制: 关'}
      </button>
      <button
        onClick={toggleVoice}
        className={`px-3 py-1 rounded border transition-all duration-200 font-mono ${
          voiceEnabled
            ? 'border-[#00ff41] bg-[#00ff4122] text-[#00ff41] shadow-[0_0_10px_#00ff4144]'
            : 'border-[#00ff4133] text-[#00ff4166] hover:border-[#00ff4166] hover:shadow-[0_0_5px_#00ff4122]'
        }`}
      >
        {voiceEnabled ? '🎤 语音控制: 开' : '🎤 语音控制: 关'}
      </button>
      <div className="ml-auto flex gap-4 opacity-30 font-mono">
        <span>F1-F4: 动画序列</span>
        <span>1-4: 切换面具</span>
        <span>空格: 暂停</span>
      </div>
    </div>
  )
}

function SequenceOverlay() {
  const activeSequence = useHackSimStore((s) => s.activeSequence)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (activeSequence) {
      setShow(true)
    } else {
      const t = setTimeout(() => setShow(false), 500)
      return () => clearTimeout(t)
    }
  }, [activeSequence])

  if (!show) return null

  const seqInfo: Record<string, { label: string; color: string }> = {
    attack: { label: 'ATTACK SEQUENCE', color: '#ff3333' },
    crack: { label: 'CRACK SEQUENCE', color: '#ff6e40' },
    scan: { label: 'SCAN SEQUENCE', color: '#ffcc00' },
    download: { label: 'DOWNLOAD SEQUENCE', color: '#00e5ff' },
  }

  const info = activeSequence ? seqInfo[activeSequence] : null
  if (!info) return null

  return (
    <div
      className="absolute inset-0 z-40 pointer-events-none flex items-center justify-center transition-opacity duration-500"
      style={{ opacity: activeSequence ? 1 : 0 }}
    >
      <div
        className="px-8 py-4 rounded-xl border-2 font-mono text-2xl font-bold tracking-widest animate-pulse"
        style={{
          color: info.color,
          borderColor: info.color,
          backgroundColor: `${info.color}15`,
          boxShadow: `0 0 40px ${info.color}33, inset 0 0 20px ${info.color}11`,
          textShadow: `0 0 10px ${info.color}88`,
        }}
      >
        {info.label}
      </div>
    </div>
  )
}

export function Dashboard({ earth, face, metrics, terminal }: DashboardProps) {
  return (
    <div className="h-screen w-screen flex flex-col p-2 gap-2">
      <CodeRain />
      <div className="relative z-10 flex flex-col flex-1 gap-2 min-h-0">
        <ControlBar />
        {/* Top section: Earth + Right sidebar */}
        <div className="flex flex-1 gap-2 min-h-0">
          {/* Earth - main visual */}
          <div className="flex-[2] border border-[#00ff4133] rounded bg-[#0a0a0a] relative overflow-hidden">
            <div className="absolute top-2 left-3 text-xs opacity-40 z-10 font-mono">
              EARTH_VIEW // LIVE
            </div>
            <SequenceOverlay />
            {earth}
          </div>

          {/* Right sidebar */}
          <div className="flex-1 flex flex-col gap-2 min-w-[280px]">
            {/* Face cam */}
            <div className="flex-1 border border-[#00ff4133] rounded bg-[#0a0a0a] relative overflow-hidden">
              <div className="absolute top-2 left-3 text-xs opacity-40 z-10 font-mono">
                FACE_CAM // ACTIVE
              </div>
              {face}
            </div>

            {/* Metrics */}
            <div className="flex-1 border border-[#00ff4133] rounded bg-[#0a0a0a] relative overflow-hidden">
              <div className="absolute top-2 left-3 text-xs opacity-40 z-10 font-mono">
                METRICS // REALTIME
              </div>
              {metrics}
            </div>
          </div>
        </div>

        {/* Bottom: Terminal */}
        <div className="h-[200px] border border-[#00ff4133] rounded bg-[#0a0a0a] relative overflow-hidden">
          <div className="absolute top-2 left-3 text-xs opacity-40 z-10 font-mono">
            TERMINAL // root@hacksim
          </div>
          {terminal}
        </div>
      </div>

      {/* Gesture & Voice feedback overlay */}
      <GestureFeedback />
    </div>
  )
}
