import { useHackSimStore } from '../../store/useHackSimStore'

const GESTURE_INFO: Record<string, { icon: string; label: string; color: string }> = {
  fist: { icon: '✊', label: '握拳拖拽旋转', color: '#ff3333' },
  open: { icon: '🖐', label: '张开暂停', color: '#00e5ff' },
  point: { icon: '👆', label: '指向旋转', color: '#00ff41' },
  peace: { icon: '✌️', label: '剪刀扫描', color: '#ffcc00' },
  pinch: { icon: '🤏', label: '捏合缩放', color: '#ff6e40' },
  fist_attack: { icon: '💥', label: '攻击已触发', color: '#ff3333' },
  open_toggle: { icon: '⏸', label: '暂停切换', color: '#00e5ff' },
  peace_scan: { icon: '📡', label: '扫描中', color: '#ffcc00' },
  point_rotate: { icon: '🌍', label: '旋转控制', color: '#00ff41' },
}

const ACTION_INFO: Record<string, { icon: string; label: string; color: string }> = {
  '攻击': { icon: '⚔️', label: '语音: 攻击', color: '#ff3333' },
  '破解': { icon: '🔓', label: '语音: 破解', color: '#ff6e40' },
  '扫描': { icon: '🔍', label: '语音: 扫描', color: '#ffcc00' },
  '下载': { icon: '📥', label: '语音: 下载', color: '#00e5ff' },
  '防护': { icon: '🛡️', label: '语音: 防护', color: '#00ff41' },
  '停止': { icon: '⏹', label: '语音: 停止', color: '#ff3333' },
}

export function GestureFeedback() {
  const handGesture = useHackSimStore((s) => s.handGesture)
  const voiceEnabled = useHackSimStore((s) => s.voiceEnabled)
  const gestureEnabled = useHackSimStore((s) => s.gestureEnabled)

  const lastAction = handGesture.lastAction
  const gesture = handGesture.gesture

  let feedback = null

  if (lastAction && ACTION_INFO[lastAction]) {
    const info = ACTION_INFO[lastAction]
    feedback = (
      <div
        className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 animate-pulse"
        style={{ borderColor: info.color, backgroundColor: `${info.color}22`, boxShadow: `0 0 20px ${info.color}44` }}
      >
        <span className="text-2xl">{info.icon}</span>
        <span className="text-sm font-bold" style={{ color: info.color }}>{info.label}</span>
      </div>
    )
  } else if (lastAction && GESTURE_INFO[lastAction]) {
    const info = GESTURE_INFO[lastAction]
    feedback = (
      <div
        className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 animate-pulse"
        style={{ borderColor: info.color, backgroundColor: `${info.color}22`, boxShadow: `0 0 20px ${info.color}44` }}
      >
        <span className="text-2xl">{info.icon}</span>
        <span className="text-sm font-bold" style={{ color: info.color }}>{info.label}</span>
      </div>
    )
  } else if (gestureEnabled && gesture && GESTURE_INFO[gesture]) {
    const info = GESTURE_INFO[gesture]
    feedback = (
      <div
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border"
        style={{ borderColor: `${info.color}88`, backgroundColor: `${info.color}11` }}
      >
        <span className="text-lg">{info.icon}</span>
        <span className="text-xs" style={{ color: info.color }}>{info.label}</span>
      </div>
    )
  }

  return (
    <div className="absolute top-12 right-4 z-50 flex flex-col items-end gap-2">
      {voiceEnabled && (
        <div className="flex items-center gap-1.5 px-2 py-1 rounded border border-[#00ff4144] bg-[#00ff4111]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse" />
          <span className="text-[9px] text-[#00ff41] opacity-70">语音识别中...</span>
          <span className="text-[9px] text-[#00ff41] opacity-50">说 "攻击/破解/扫描/下载/防护/停止"</span>
        </div>
      )}
      {gestureEnabled && (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded border border-[#00e5ff44] bg-[#00e5ff11]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-pulse" />
            <span className="text-[9px] text-[#00e5ff] opacity-70">手势追踪中...</span>
            <span className="text-[9px] text-[#00e5ff] opacity-50">握拳=旋转 张开=暂停 指向=旋转 捏合=缩放 剪刀=扫描</span>
          </div>
          {/* Debug: raw tracking data */}
          <div className="flex items-center gap-2 px-2 py-1 rounded border border-[#00e5ff22] bg-[#00e5ff08] font-mono">
            <span className="text-[8px] text-[#00e5ff] opacity-60">
              手势: {gesture ?? '无'} | 位置: {handGesture.handCenter
                ? `${handGesture.handCenter.x.toFixed(2)}, ${handGesture.handCenter.y.toFixed(2)}`
                : '未检测'} | 捏合: {handGesture.pinchDistance?.toFixed(3) ?? '-'}
            </span>
          </div>
        </div>
      )}
      {feedback && (
        <div className="transition-all duration-300">
          {feedback}
        </div>
      )}
    </div>
  )
}
