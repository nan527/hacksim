import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useHackSimStore } from '../../store/useHackSimStore'

function AttackLine({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
  const particleRef = useRef<THREE.Mesh>(null!)
  const progressRef = useRef(0)

  const curve = useMemo(() => {
    const mid = new THREE.Vector3(
      (from[0] + to[0]) / 2,
      (from[1] + to[1]) / 2,
      (from[2] + to[2]) / 2,
    )
    const dist = new THREE.Vector3(...from).distanceTo(new THREE.Vector3(...to))
    mid.normalize().multiplyScalar(2 + dist * 0.3)
    return new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...from),
      mid,
      new THREE.Vector3(...to),
    )
  }, [from, to])

  const points = useMemo(() => curve.getPoints(50), [curve])
  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points])

  useFrame((_, delta) => {
    progressRef.current += delta * 0.5
    if (progressRef.current > 1) progressRef.current = 0
    if (particleRef.current) {
      const point = curve.getPoint(progressRef.current)
      particleRef.current.position.copy(point)
    }
  })

  return (
    <group>
      <line geometry={geometry}>
        <lineBasicMaterial color="#00ff41" transparent opacity={0.4} />
      </line>
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color="#ffff00" />
      </mesh>
    </group>
  )
}

export function AttackLines() {
  const attackLines = useHackSimStore((s) => s.attackLines)

  return (
    <group>
      {attackLines.map((line) => (
        <AttackLine key={line.id} from={line.from} to={line.to} />
      ))}
    </group>
  )
}
