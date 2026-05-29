import { useRef, useEffect } from 'react'
import { useMediaPipeFace } from '../../hooks/useMediaPipeFace'
import { useHackSimStore } from '../../store/useHackSimStore'

const MASK_SVGS: Record<string, string> = {
  anonymous: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="100" rx="70" ry="90" fill="#1a1a1a" stroke="#00ff41" stroke-width="2"/>
    <ellipse cx="75" cy="80" rx="15" ry="20" fill="#0a0a0a" stroke="#00ff41" stroke-width="1.5"/>
    <ellipse cx="125" cy="80" rx="15" ry="20" fill="#0a0a0a" stroke="#00ff41" stroke-width="1.5"/>
    <path d="M 60 130 Q 100 160 140 130" fill="none" stroke="#00ff41" stroke-width="2"/>
    <path d="M 100 40 L 90 20 L 110 20 Z" fill="#00ff41"/>
  </svg>`,
  skull: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="90" rx="65" ry="75" fill="#e0e0e0" stroke="#333" stroke-width="2"/>
    <ellipse cx="75" cy="75" rx="18" ry="22" fill="#0a0a0a"/>
    <ellipse cx="125" cy="75" rx="18" ry="22" fill="#0a0a0a"/>
    <path d="M 85 120 L 90 110 L 95 120 L 100 110 L 105 120 L 110 110 L 115 120" fill="none" stroke="#333" stroke-width="2"/>
    <ellipse cx="100" cy="100" rx="8" ry="6" fill="#0a0a0a"/>
  </svg>`,
  cyber: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="40" width="140" height="120" rx="10" fill="#0a0e1a" stroke="#00e5ff" stroke-width="2"/>
    <rect x="50" y="60" width="40" height="30" rx="5" fill="#001a2a" stroke="#00e5ff" stroke-width="1.5"/>
    <rect x="110" y="60" width="40" height="30" rx="5" fill="#001a2a" stroke="#00e5ff" stroke-width="1.5"/>
    <line x1="60" y1="75" x2="80" y2="75" stroke="#00e5ff" stroke-width="1"/>
    <line x1="120" y1="75" x2="140" y2="75" stroke="#00e5ff" stroke-width="1"/>
    <rect x="70" y="110" width="60" height="10" rx="2" fill="#001a2a" stroke="#00e5ff" stroke-width="1"/>
    <circle cx="100" cy="45" r="3" fill="#ff6e40"/>
  </svg>`,
  matrix: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="30" width="140" height="140" rx="5" fill="#000" stroke="#00ff41" stroke-width="1"/>
    <text x="40" y="55" fill="#00ff41" font-size="10" font-family="monospace">01001 10110</text>
    <text x="40" y="70" fill="#00ff41" font-size="10" font-family="monospace">11010 01001</text>
    <text x="40" y="85" fill="#00ff41" font-size="10" font-family="monospace">00111 10100</text>
    <text x="40" y="100" fill="#00ff41" font-size="10" font-family="monospace">10100 01011</text>
    <text x="40" y="115" fill="#00ff41" font-size="10" font-family="monospace">01110 11001</text>
    <text x="40" y="130" fill="#00ff41" font-size="10" font-family="monospace">10001 00110</text>
    <text x="40" y="145" fill="#00ff41" font-size="10" font-family="monospace">01010 10101</text>
    <ellipse cx="80" cy="90" rx="12" ry="15" fill="none" stroke="#00ff41" stroke-width="1.5"/>
    <ellipse cx="120" cy="90" rx="12" ry="15" fill="none" stroke="#00ff41" stroke-width="1.5"/>
  </svg>`,
}

export function FaceCanvas() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const maskImgRef = useRef<HTMLImageElement | null>(null)
  const { currentMask, faceDetected } = useHackSimStore()
  const landmarksRef = useMediaPipeFace(videoRef)

  useEffect(() => {
    const svg = MASK_SVGS[currentMask]
    const blob = new Blob([svg], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      maskImgRef.current = img
    }
    img.src = url
    return () => URL.revokeObjectURL(url)
  }, [currentMask])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let animId: number

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (videoRef.current && videoRef.current.readyState >= 2) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height)
      }

      if (faceDetected && landmarksRef.current && maskImgRef.current) {
        const landmarks = landmarksRef.current
        const top = landmarks[10]
        const bottom = landmarks[152]
        const left = landmarks[234]
        const right = landmarks[454]

        const cx = (left.x + right.x) / 2 * canvas.width
        const cy = (top.y + bottom.y) / 2 * canvas.height
        const faceWidth = Math.abs(right.x - left.x) * canvas.width * 1.5
        const faceHeight = Math.abs(bottom.y - top.y) * canvas.height * 1.8

        ctx.save()
        ctx.translate(cx, cy)
        ctx.drawImage(
          maskImgRef.current,
          -faceWidth / 2,
          -faceHeight / 2,
          faceWidth,
          faceHeight
        )
        ctx.restore()
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animId)
  }, [faceDetected, landmarksRef])

  return (
    <div className="h-full flex flex-col p-3 pt-8">
      <div className="flex-1 relative">
        <video ref={videoRef} className="hidden" playsInline autoPlay muted />
        <canvas
          ref={canvasRef}
          width={320}
          height={240}
          className="w-full h-full object-cover rounded border border-[#00ff4122]"
        />
        {!faceDetected && (
          <div className="absolute inset-0 flex items-center justify-center text-xs opacity-50">
            NO FACE DETECTED
          </div>
        )}
      </div>
      <MaskSelector />
    </div>
  )
}

function MaskSelector() {
  const { currentMask, setMask } = useHackSimStore()
  const masks = [
    { key: 'anonymous', label: '🎭', name: 'Anonymous' },
    { key: 'skull', label: '💀', name: 'Skull' },
    { key: 'cyber', label: '🤖', name: 'Cyber' },
    { key: 'matrix', label: '🟢', name: 'Matrix' },
  ]

  return (
    <div className="flex gap-2 mt-2">
      {masks.map((m) => (
        <button
          key={m.key}
          onClick={() => setMask(m.key as any)}
          className={`flex-1 text-center p-1 rounded text-xs border transition-colors ${
            currentMask === m.key
              ? 'border-[#00ff41] bg-[#00ff4111]'
              : 'border-[#00ff4133] hover:border-[#00ff4166]'
          }`}
        >
          <div>{m.label}</div>
          <div className="text-[9px] opacity-60">{m.name}</div>
        </button>
      ))}
    </div>
  )
}
