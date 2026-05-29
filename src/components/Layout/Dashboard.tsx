import { ReactNode } from 'react'
import { CodeRain } from './CodeRain'

interface DashboardProps {
  earth: ReactNode
  face: ReactNode
  metrics: ReactNode
  terminal: ReactNode
}

export function Dashboard({ earth, face, metrics, terminal }: DashboardProps) {
  return (
    <div className="h-screen w-screen flex flex-col p-2 gap-2">
      <CodeRain />
      <div className="relative z-10 flex flex-col flex-1 gap-2">
      {/* Top section: Earth + Right sidebar */}
      <div className="flex flex-1 gap-2 min-h-0">
        {/* Earth - main visual */}
        <div className="flex-[2] border border-[#00ff4133] rounded bg-[#0a0a0a] relative overflow-hidden">
          <div className="absolute top-2 left-3 text-xs opacity-40 z-10">
            EARTH_VIEW // LIVE
          </div>
          {earth}
        </div>

        {/* Right sidebar */}
        <div className="flex-1 flex flex-col gap-2 min-w-[280px]">
          {/* Face cam */}
          <div className="flex-1 border border-[#00ff4133] rounded bg-[#0a0a0a] relative overflow-hidden">
            <div className="absolute top-2 left-3 text-xs opacity-40 z-10">
              FACE_CAM // ACTIVE
            </div>
            {face}
          </div>

          {/* Metrics */}
          <div className="flex-1 border border-[#00ff4133] rounded bg-[#0a0a0a] relative overflow-hidden">
            <div className="absolute top-2 left-3 text-xs opacity-40 z-10">
              METRICS // REALTIME
            </div>
            {metrics}
          </div>
        </div>
      </div>

      {/* Bottom: Terminal */}
      <div className="h-[200px] border border-[#00ff4133] rounded bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-2 left-3 text-xs opacity-40 z-10">
          TERMINAL // root@hacksim
        </div>
        {terminal}
      </div>
      </div>
    </div>
  )
}
