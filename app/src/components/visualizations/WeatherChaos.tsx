'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls, Line } from '@react-three/drei'
import * as THREE from 'three'

const PARTICLE_COUNT = 700

const FAILED_PREDICTIONS = [
  { text: '"Stocks at a permanent high plateau"\n— Irving Fisher, 1929', x: -4.0, y: 3.5 },
  { text: '"Global growth will remain strong"\n— IMF World Outlook, 2007',    x:  1.8, y: 2.2 },
  { text: '"No nationwide decline in house prices"\n— Bernanke, 2005',        x: -2.8, y: -1.8 },
  { text: '"Brexit will cause immediate recession"\n— HM Treasury, 2016',     x:  2.5, y: -2.8 },
]

function CloudParticles() {
  const ref = useRef<THREE.Points>(null)

  const { ordered, chaotic } = useMemo(() => {
    const o = new Float32Array(PARTICLE_COUNT * 3)
    const c = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = i / PARTICLE_COUNT
      // Ordered = sine wave (forecast model)
      o[i*3]   = (t - 0.5) * 16
      o[i*3+1] = Math.sin(t * Math.PI * 5) * 2.2 + t * 2
      o[i*3+2] = Math.cos(t * Math.PI * 3) * 0.5
      // Chaotic = random scatter (reality)
      c[i*3]   = o[i*3] + (Math.random() - 0.5) * 6
      c[i*3+1] = o[i*3+1] + (Math.random() - 0.5) * 8
      c[i*3+2] = (Math.random() - 0.5) * 3
    }
    return { ordered: o, chaotic: c }
  }, [])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(ordered.slice(), 3))
    return g
  }, [ordered])

  useFrame((state) => {
    if (!ref.current) return
    // Slow oscillation between ordered forecast and chaotic reality
    const blend = (Math.sin(state.clock.elapsedTime * 0.35) + 1) / 2
    const pos   = ref.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
      pos[i] = ordered[i] * (1 - blend) + chaotic[i] * blend
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.1} color="#8090b0" transparent opacity={0.65} sizeAttenuation />
    </points>
  )
}

function WeatherVane() {
  const vaneRef = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (vaneRef.current) {
      // Unpredictable wobble
      vaneRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.7) * 1.2 +
        Math.sin(state.clock.elapsedTime * 1.9) * 0.6 +
        Math.sin(state.clock.elapsedTime * 3.1) * 0.3
    }
  })
  return (
    <group position={[7, -3, 0]}>
      {/* Post */}
      <mesh>
        <cylinderGeometry args={[0.04, 0.04, 2.2, 6]} />
        <meshStandardMaterial color="#8a6040" roughness={0.9} />
      </mesh>
      {/* Arrow */}
      <group ref={vaneRef} position={[0, 1.1, 0]}>
        <mesh position={[0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.1, 0.6, 4]} />
          <meshStandardMaterial color="#d4891f" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.06, 0.9, 0.04]} />
          <meshStandardMaterial color="#d4891f" metalness={0.7} />
        </mesh>
      </group>
      <Text position={[0, -1.5, 0]} fontSize={0.2} color="#6a5030" anchorX="center">
        FORECAST
      </Text>
    </group>
  )
}

function Scene() {
  const dividerPts = [new THREE.Vector3(-9, 0, 0), new THREE.Vector3(9, 0, 0)]

  return (
    <group>
      <ambientLight intensity={0.3} color="#c8d0e0" />
      <directionalLight position={[5, 8, 5]} intensity={0.8} color="#fff0d0" />

      <Text position={[0, 6.5, 0]} fontSize={0.48} color="#6080b0" anchorX="center">
        WEATHER FORECAST vs REALITY
      </Text>
      <Text position={[0, 5.8, 0]} fontSize={0.2} color="#384858" anchorX="center">
        The economy is a weather system — beautifully modelled, stubbornly unpredictable
      </Text>

      <CloudParticles />

      <Line points={dividerPts} color="#2a3a4a" lineWidth={1} />
      <Text position={[-8.5,  0.35, 0]} fontSize={0.22} color="#2a4050">MODEL ↑</Text>
      <Text position={[-8.5, -0.35, 0]} fontSize={0.22} color="#2a4050">REALITY ↓</Text>

      {FAILED_PREDICTIONS.map((p, i) => (
        <Text key={i} position={[p.x, p.y, 1]} fontSize={0.17} color="#c06040" anchorX="center" anchorY="middle" textAlign="center" maxWidth={6.5}>
          {p.text}
        </Text>
      ))}

      <WeatherVane />
    </group>
  )
}

export default function WeatherChaos() {
  return (
    <Canvas camera={{ position: [0, 0, 20], fov: 58 }}>
      <color attach="background" args={['#06080e']} />
      <Scene />
      <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.2} />
    </Canvas>
  )
}
