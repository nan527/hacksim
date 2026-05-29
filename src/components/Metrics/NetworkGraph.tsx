import { useRef, useEffect, useCallback } from 'react'
import { useHackSimStore } from '../../store/useHackSimStore'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  infected: boolean
  connections: number[]
}

export function NetworkGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<Node[]>([])
  const animRef = useRef<number>(0)
  const setActiveSequence = useHackSimStore((s) => s.setActiveSequence)

  const initNodes = useCallback(() => {
    const nodes: Node[] = []
    for (let i = 0; i < 20; i++) {
      nodes.push({
        x: 50 + Math.random() * 200,
        y: 30 + Math.random() * 140,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        infected: false,
        connections: [],
      })
    }
    for (let i = 0; i < nodes.length; i++) {
      const numConn = 1 + Math.floor(Math.random() * 3)
      for (let j = 0; j < numConn; j++) {
        const target = Math.floor(Math.random() * nodes.length)
        if (target !== i && !nodes[i].connections.includes(target)) {
          nodes[i].connections.push(target)
        }
      }
    }
    nodesRef.current = nodes
  }, [])

  useEffect(() => {
    initNodes()
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const animate = () => {
      const nodes = nodesRef.current
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      nodes.forEach((node) => {
        node.x += node.vx
        node.y += node.vy
        if (node.x < 20 || node.x > 280) node.vx *= -1
        if (node.y < 20 || node.y > 160) node.vy *= -1
      })

      nodes.forEach((node) => {
        node.connections.forEach((targetIdx) => {
          const target = nodes[targetIdx]
          ctx.beginPath()
          ctx.moveTo(node.x, node.y)
          ctx.lineTo(target.x, target.y)
          ctx.strokeStyle = node.infected || target.infected
            ? 'rgba(255, 110, 64, 0.4)'
            : 'rgba(0, 255, 65, 0.15)'
          ctx.stroke()
        })
      })

      nodes.forEach((node) => {
        ctx.beginPath()
        ctx.arc(node.x, node.y, 3, 0, Math.PI * 2)
        ctx.fillStyle = node.infected ? '#ff6e40' : '#00ff41'
        ctx.fill()
        if (node.infected) {
          ctx.beginPath()
          ctx.arc(node.x, node.y, 6, 0, Math.PI * 2)
          ctx.strokeStyle = 'rgba(255, 110, 64, 0.3)'
          ctx.stroke()
        }
      })

      animRef.current = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animRef.current)
  }, [initNodes])

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const nodes = nodesRef.current
    const clicked = nodes.find(
      (n) => Math.hypot(n.x - x, n.y - y) < 10
    )
    if (clicked) {
      clicked.infected = true
      clicked.connections.forEach((idx) => {
        setTimeout(() => { nodes[idx].infected = true }, 300)
      })
      setActiveSequence('scan')
    }
  }

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={180}
      className="w-full h-full cursor-pointer"
      onClick={handleClick}
    />
  )
}
