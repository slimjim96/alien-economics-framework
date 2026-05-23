'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const SHEEP_COUNT = 80
const CLIFF_X     = 5.5

function SheepParticles() {
  const ref = useRef<THREE.Points>(null)

  const { positions, velocities } = useMemo(() => {
    const pos  = new Float32Array(SHEEP_COUNT * 3)
    const vel  = new Float32Array(SHEEP_COUNT * 3)
    for (let i = 0; i < SHEEP_COUNT; i++) {
      pos[i*3]   = (Math.random() - 0.5) * 10
      pos[i*3+1] = (Math.random() - 0.5) * 4
      pos[i*3+2] = (Math.random() - 0.5) * 2
      vel[i*3]   = 0.01 + Math.random() * 0.02    // Rightward drift — toward cliff
      vel[i*3+1] = (Math.random() - 0.5) * 0.005
      vel[i*3+2] = (Math.random() - 0.5) * 0.005
    }
    return { positions: pos, velocities: vel }
  }, [])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3))
    return g
  }, [positions])

  useFrame((state) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array as Float32Array
    const t   = state.clock.elapsedTime

    for (let i = 0; i < SHEEP_COUNT; i++) {
      let x = pos[i*3], y = pos[i*3+1], z = pos[i*3+2]

      if (x > CLIFF_X) {
        // Falling off cliff — reset to left side
        pos[i*3]   = -6 + Math.random() * 2
        pos[i*3+1] = (Math.random() - 0.5) * 3
        pos[i*3+2] = (Math.random() - 0.5) * 2
        velocities[i*3] = 0.015 + Math.random() * 0.02
      } else {
        // Herding behavior: accelerate toward the crowd
        const herdX = Math.sin(t * 0.4 + i * 0.1) * 2
        x += velocities[i*3] + (herdX > x ? 0.003 : -0.003)
        y += velocities[i*3+1]
        z += velocities[i*3+2]
        pos[i*3]   = x
        pos[i*3+1] = Math.max(-3, Math.min(3, y))
        pos[i*3+2] = z
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.22} color="#d4c8a0" transparent opacity={0.85} sizeAttenuation />
    </points>
  )
}

function CliffEdge() {
  return (
    <group>
      {/* Cliff face */}
      <mesh position={[CLIFF_X, -1, 0]}>
        <boxGeometry args={[0.3, 6, 2.5]} />
        <meshStandardMaterial color="#8a7060" roughness={0.9} />
      </mesh>
      {/* Grass top */}
      <mesh position={[CLIFF_X - 0.5, 2.1, 0]}>
        <boxGeometry args={[1, 0.12, 2.5]} />
        <meshStandardMaterial color="#3d7a3d" roughness={0.85} />
      </mesh>
      <Text position={[CLIFF_X + 1.2, 0, 0]} fontSize={0.3} color="#c05030" anchorX="left">
        {'MARKET\nPANIC'}
      </Text>
    </group>
  )
}

const BIASES = [
  { label: 'Loss Aversion\n"Sell! Sell!"',        x: -3.5, y:  2.8, color: '#e74c3c' },
  { label: 'Recency Bias\n"It\'ll keep going up"', x:  1.0, y:  3.2, color: '#e67e22' },
  { label: 'Herding\n"Everyone else is buying"',  x: -1.0, y: -2.8, color: '#e67e22' },
  { label: 'Anchoring\n"It was $100, $60 is cheap"', x: -5.5, y: -0.5, color: '#c0392b' },
]

function Scene() {
  return (
    <group>
      <ambientLight intensity={0.5} color="#ffe8c0" />
      <directionalLight position={[5, 10, 5]} intensity={1.2} color="#fff0d0" />

      <Text position={[0, 5, 0]} fontSize={0.44} color="#c08030" anchorX="center">
        THE HERD
      </Text>
      <Text position={[0, 4.35, 0]} fontSize={0.2} color="#706040" anchorX="center">
        cognitive biases turn investors into stampeding animals
      </Text>

      {/* Ground */}
      <mesh position={[0, -3.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[22, 5]} />
        <meshStandardMaterial color="#3d6020" roughness={0.9} />
      </mesh>

      <SheepParticles />
      <CliffEdge />

      {BIASES.map((b, i) => (
        <Text key={i} position={[b.x, b.y, 0]} fontSize={0.22} color={b.color} anchorX="center" textAlign="center" maxWidth={4}>
          {b.label}
        </Text>
      ))}

      {/* Sheepdog label — the rational investor */}
      <Text position={[-7.5, 0, 0]} fontSize={0.28} color="#27ae60" anchorX="center">
        🐕 SHEEPDOG
      </Text>
      <Text position={[-7.5, -0.5, 0]} fontSize={0.16} color="#1a6a30" anchorX="center">
        The disciplined investor
      </Text>
    </group>
  )
}

export default function HerdBehavior() {
  return (
    <Canvas camera={{ position: [0, 0, 18], fov: 58 }}>
      <color attach="background" args={['#080c04']} />
      <Scene />
      <OrbitControls enablePan={false} autoRotate autoRotateSpeed={0.3} />
    </Canvas>
  )
}
