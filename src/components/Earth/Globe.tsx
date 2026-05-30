import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useHackSimStore } from '../../store/useHackSimStore'

export function Globe() {
  const groupRef = useRef<THREE.Group>(null!)
  const atmosphereRef = useRef<THREE.Mesh>(null!)
  const lastHandPosRef = useRef<{ x: number; y: number } | null>(null)
  const lastPinchRef = useRef<number | null>(null)

  const earthMaterial = useMemo(() => {
    return new THREE.MeshPhongMaterial({
      color: '#1a3a2a',
      emissive: '#001a0a',
      shininess: 10,
      wireframe: false,
    })
  }, [])

  const atmosphereMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color('#00ff41') },
        viewVector: { value: new THREE.Vector3(0, 0, 1) },
      },
      vertexShader: `
        uniform vec3 viewVector;
        varying float intensity;
        void main() {
          vec3 vNormal = normalize(normalMatrix * normal);
          vec3 vNormel = normalize(normalMatrix * viewVector);
          intensity = pow(0.7 - dot(vNormal, vNormel), 2.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying float intensity;
        void main() {
          vec3 glow = glowColor * intensity;
          gl_FragColor = vec4(glow, intensity * 0.4);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
    })
  }, [])

  useFrame(() => {
    if (!groupRef.current) return

    // Auto-rotate
    groupRef.current.rotation.y += 0.001

    // Gesture-driven rotation
    const { gestureEnabled, handGesture } = useHackSimStore.getState()
    if (!gestureEnabled) {
      lastHandPosRef.current = null
      lastPinchRef.current = null
      return
    }

    const { handCenter, pinchDistance, gesture } = handGesture
    const canRotate = gesture === 'fist' || gesture === 'pinch' || gesture === 'point'

    if (handCenter && canRotate) {
      if (lastHandPosRef.current) {
        const dx = handCenter.x - lastHandPosRef.current.x
        const dy = handCenter.y - lastHandPosRef.current.y

        // Camera x is mirrored, so negate dx to feel natural
        groupRef.current.rotation.y -= dx * 4
        groupRef.current.rotation.x -= dy * 4
        // Clamp vertical rotation
        groupRef.current.rotation.x = Math.max(-1.2, Math.min(1.2, groupRef.current.rotation.x))
      }
      lastHandPosRef.current = { x: handCenter.x, y: handCenter.y }
    } else {
      lastHandPosRef.current = null
    }

    // Pinch to zoom — move camera along its forward direction
    if (pinchDistance !== null && gesture === 'pinch') {
      if (lastPinchRef.current !== null) {
        const delta = (pinchDistance - lastPinchRef.current) * 8
        // We can't easily move the camera here without fighting OrbitControls,
        // but we can scale the group slightly as visual feedback
        const s = THREE.MathUtils.clamp(groupRef.current.scale.x + delta * 0.5, 0.5, 2.0)
        groupRef.current.scale.setScalar(s)
      }
      lastPinchRef.current = pinchDistance
    } else {
      lastPinchRef.current = null
      // Reset scale smoothly
      const s = groupRef.current.scale.x
      if (Math.abs(s - 1) > 0.01) {
        groupRef.current.scale.setScalar(s + (1 - s) * 0.1)
      }
    }
  })

  return (
    <>
      <ambientLight intensity={0.1} />
      <directionalLight position={[5, 3, 5]} intensity={0.8} />

      <group ref={groupRef}>
        <mesh material={earthMaterial}>
          <sphereGeometry args={[2, 64, 64]} />
        </mesh>

        <mesh ref={atmosphereRef} material={atmosphereMaterial}>
          <sphereGeometry args={[2.15, 64, 64]} />
        </mesh>

        <mesh>
          <sphereGeometry args={[2.01, 32, 32]} />
          <meshBasicMaterial color="#00ff41" wireframe transparent opacity={0.05} />
        </mesh>
      </group>

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={8}
        autoRotate={false}
        enableDamping
        dampingFactor={0.1}
      />
    </>
  )
}
