import { useRef, useEffect } from 'react'

export function WaveformChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dataRef = useRef<number[]>(new Array(100).fill(0))
  const animRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const animate = () => {
      const data = dataRef.current
      data.shift()
      data.push(0.3 + Math.random() * 0.5)

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      ctx.beginPath()
      ctx.moveTo(0, canvas.height)
      data.forEach((val, i) => {
        const x = (i / data.length) * canvas.width
        const y = canvas.height - val * canvas.height * 0.8
        ctx.lineTo(x, y)
      })
      ctx.lineTo(canvas.width, canvas.height)
      ctx.closePath()
      ctx.fillStyle = 'rgba(0, 255, 65, 0.1)'
      ctx.fill()

      ctx.beginPath()
      data.forEach((val, i) => {
        const x = (i / data.length) * canvas.width
        const y = canvas.height - val * canvas.height * 0.8
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.strokeStyle = '#00ff41'
      ctx.lineWidth = 1.5
      ctx.stroke()

      animRef.current = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animRef.current)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={80}
      className="w-full h-full"
    />
  )
}
