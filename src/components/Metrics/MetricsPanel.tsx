import { useEffect } from 'react'
import { useHackSimStore } from '../../store/useHackSimStore'

function MetricCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border border-[#00ff4122] p-2 rounded">
      <div className="text-[9px] opacity-50">{label}</div>
      <div className="text-lg" style={{ textShadow: '0 0 8px #00ff41' }}>{value}</div>
      {sub && <div className="text-[9px] opacity-60">{sub}</div>}
    </div>
  )
}

export function MetricsPanel() {
  const { metrics, updateMetrics } = useHackSimStore()

  useEffect(() => {
    const interval = setInterval(() => {
      updateMetrics({
        packetsPerSec: Math.floor(8000 + Math.random() * 10000),
        activeThreats: Math.floor(Math.random() * 12),
        nodesCompromised: Math.floor(Math.random() * 300),
        dataExfiltrated: +(Math.random() * 10).toFixed(1),
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [updateMetrics])

  const compromisedPct = Math.round((metrics.nodesCompromised / metrics.totalNodes) * 100)
  const dataPct = Math.round((metrics.dataExfiltrated / metrics.totalData) * 100)

  return (
    <div className="h-full p-3 pt-8 grid grid-cols-2 gap-2 text-xs">
      <MetricCard
        label="PACKETS/SEC"
        value={metrics.packetsPerSec.toLocaleString()}
        sub="▲ LIVE"
      />
      <MetricCard
        label="ACTIVE THREATS"
        value={String(metrics.activeThreats)}
        sub={metrics.activeThreats > 5 ? 'CRITICAL' : 'NORMAL'}
      />
      <MetricCard
        label="NODES COMPROMISED"
        value={`${metrics.nodesCompromised} / ${metrics.totalNodes}`}
        sub={`${'■'.repeat(Math.floor(compromisedPct / 10))}${'□'.repeat(10 - Math.floor(compromisedPct / 10))} ${compromisedPct}%`}
      />
      <MetricCard
        label="DATA EXFILTRATED"
        value={`${metrics.dataExfiltrated} GB`}
        sub={`${'■'.repeat(Math.floor(dataPct / 10))}${'□'.repeat(10 - Math.floor(dataPct / 10))} ${dataPct}%`}
      />
    </div>
  )
}
