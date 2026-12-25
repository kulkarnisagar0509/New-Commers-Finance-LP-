import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { useRef, useMemo, Suspense } from 'react'
import * as THREE from 'three'
import { useIsMobile } from '../lib/useMediaQuery.js'

/* A stack of rising "funding" bars — the brand upward-arrow motif in 3D */
function GrowthBars() {
  const group = useRef()
  const bars = useRef([])
  const heights = useMemo(() => [0.55, 0.85, 1.2, 1.65, 2.15], [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    bars.current.forEach((b, i) => {
      if (!b) return
      b.scale.y = THREE.MathUtils.lerp(b.scale.y, heights[i] + Math.sin(t * 1.2 + i) * 0.04, 0.1)
    })
    if (group.current) group.current.rotation.y = Math.sin(t * 0.25) * 0.18
  })

  return (
    <group ref={group} position={[0, -0.2, 0]}>
      {heights.map((h, i) => (
        <mesh
          key={i}
          ref={(el) => (bars.current[i] = el)}
          position={[i * 0.62 - 1.24, h / 2, 0]}
          scale={[0.42, 0.01, 0.42]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={i >= 3 ? '#C9962D' : '#0B1F4D'}
            metalness={0.65}
            roughness={0.25}
            emissive={i >= 3 ? '#C9962D' : '#082B67'}
            emissiveIntensity={i >= 3 ? 0.18 : 0.05}
          />
        </mesh>
      ))}
      {/* base plate */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.4, 1.6]} />
        <meshStandardMaterial color="#0B1F4D" metalness={0.4} roughness={0.6} transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

/* A slow orbit of particles — the "ecosystem" (reduced on mobile) */
function Particles({ count = 90 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 2.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4.5
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#DDB25A" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Rig({ mobile }) {
  useFrame((state) => {
    const x = state.pointer.x * (mobile ? 0.15 : 0.3)
    const y = state.pointer.y * (mobile ? 0.1 : 0.2)
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x, 0.04)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, y, 0.04)
    state.camera.lookAt(0, 0.5, 0)
  })
  return null
}

export default function HeroScene() {
  const mobile = useIsMobile()
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 1.8]}
      camera={{ position: [0, 1.4, 6.2], fov: 42 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      frameloop="always"
      style={{ pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 4]} intensity={1.4} color="#fff7e6" />
        {!mobile && <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#9bb8ff" />}
        <GrowthBars />
        <Particles count={mobile ? 32 : 90} />
        <ContactShadows
          position={[0, -1.6, 0]}
          opacity={mobile ? 0.28 : 0.35}
          scale={mobile ? 6 : 8}
          blur={3}
          far={4}
          color="#082B67"
        />
        <Environment preset="city" />
        <Rig mobile={mobile} />
      </Suspense>
    </Canvas>
  )
}