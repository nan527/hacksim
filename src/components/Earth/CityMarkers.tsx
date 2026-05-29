import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { cities, latLngToVector3 } from '../../data/cities'

function CityMarker({ position, name }: { position: [number, number, number]; name: string }) {
  const ringRef = useRef<THREE.Mesh>(null!)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (ringRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.3
      ringRef.current.scale.set(scale, scale, scale)
    }
  })

  return (
    <group position={position}>
      <mesh
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshBasicMaterial color={hovered ? '#ffff00' : '#00ff41'} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.03, 0.05, 16]} />
        <meshBasicMaterial color="#00ff41" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

export function CityMarkers() {
  return (
    <group>
      {cities.map((city) => {
        const pos = latLngToVector3(city.lat, city.lng, 2.02)
        return <CityMarker key={city.name} position={pos} name={city.name} />
      })}
    </group>
  )
}
